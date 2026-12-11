import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Award,
  Check,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type { QuizQuestion, QuizResultRecord } from '../types';

interface LessonQuizProps {
  lessonId: number;
  lessonPaddedId: string;
  lessonTitle: string;
  questions: QuizQuestion[];
  accentHex: string;
  accentSoft: string;
  accentBorder: string;
  savedResult?: QuizResultRecord;
  nextLesson?: { id: number; paddedId: string; title: string };
  onCompleteQuiz: (score: number, total: number) => void;
  onNavigateNext?: (lessonId: number) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

const TYPE_LABELS: Record<QuizQuestion['type'], string> = {
  single: 'Выбор одного ответа',
  multiple: 'Несколько правильных ответов',
  boolean: 'Правда или ложь',
  order: 'Правильный порядок шагов',
  visual: 'Вопрос по схеме / примеру',
};

function deterministicShuffle(items: string[], seed: number): string[] {
  const arr = [...items];
  if (arr.length <= 1) return arr;
  // Ensure order is NOT identical to correctOrder so child actively arranges steps
  for (let i = arr.length - 1; i > 0; i--) {
    const j = (seed * 7 + i * 3) % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  const sameAsOriginal = arr.every((item, idx) => item === items[idx]);
  if (sameAsOriginal && arr.length >= 2) {
    const first = arr[0];
    arr[0] = arr[arr.length - 1];
    arr[arr.length - 1] = first;
  }
  return arr;
}

export const LessonQuiz: React.FC<LessonQuizProps> = ({
  lessonId,
  lessonPaddedId,
  questions,
  accentHex,
  accentSoft,
  accentBorder,
  savedResult,
  nextLesson,
  onCompleteQuiz,
  onNavigateNext,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedSingle, setSelectedSingle] = useState<number | null>(null);
  const [selectedMulti, setSelectedMulti] = useState<number[]>([]);
  const [orderedItems, setOrderedItems] = useState<string[]>([]);
  const [isChecked, setIsChecked] = useState(false);
  const [isCurrentCorrect, setIsCurrentCorrect] = useState(false);
  const [results, setResults] = useState<boolean[]>([]);
  const [finished, setFinished] = useState(false);

  const currentQuestion = questions[currentIdx];

  // Reset quiz whenever switching to another lesson
  useEffect(() => {
    setCurrentIdx(0);
    setSelectedSingle(null);
    setSelectedMulti([]);
    setIsChecked(false);
    setIsCurrentCorrect(false);
    setResults([]);
    setFinished(false);
  }, [lessonId]);

  // Prepare shuffled order items whenever arriving at an 'order' question
  useEffect(() => {
    if (currentQuestion?.type === 'order' && currentQuestion.correctOrder) {
      setOrderedItems(
        deterministicShuffle(
          currentQuestion.correctOrder,
          lessonId + currentIdx + 1,
        ),
      );
    } else {
      setOrderedItems([]);
    }
  }, [currentQuestion, lessonId, currentIdx]);

  const canCheck = useMemo(() => {
    if (!currentQuestion || isChecked) return false;
    if (currentQuestion.type === 'multiple') return selectedMulti.length > 0;
    if (currentQuestion.type === 'order') return orderedItems.length > 0;
    return selectedSingle !== null;
  }, [currentQuestion, isChecked, selectedMulti, orderedItems, selectedSingle]);

  const toggleMulti = (idx: number) => {
    if (isChecked) return;
    setSelectedMulti((prev) =>
      prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx].sort((a, b) => a - b),
    );
  };

  const moveOrderItem = (fromIdx: number, direction: -1 | 1) => {
    if (isChecked) return;
    const toIdx = fromIdx + direction;
    if (toIdx < 0 || toIdx >= orderedItems.length) return;
    setOrderedItems((prev) => {
      const next = [...prev];
      const temp = next[fromIdx];
      next[fromIdx] = next[toIdx];
      next[toIdx] = temp;
      return next;
    });
  };

  const handleCheckAnswer = () => {
    if (!currentQuestion || isChecked) return;
    let correct = false;

    if (currentQuestion.type === 'multiple') {
      const expected = [...(currentQuestion.correctIndices ?? [])].sort((a, b) => a - b);
      const picked = [...selectedMulti].sort((a, b) => a - b);
      correct =
        expected.length === picked.length &&
        expected.every((val, i) => val === picked[i]);
    } else if (currentQuestion.type === 'order') {
      const expected = currentQuestion.correctOrder ?? [];
      correct =
        expected.length === orderedItems.length &&
        expected.every((val, i) => val === orderedItems[i]);
    } else {
      correct = selectedSingle === currentQuestion.correctIndex;
    }

    setIsCurrentCorrect(correct);
    setIsChecked(true);
    setResults((prev) => [...prev, correct]);
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedSingle(null);
      setSelectedMulti([]);
      setIsChecked(false);
      setIsCurrentCorrect(false);
    } else {
      const totalScore = results.filter(Boolean).length;
      setFinished(true);
      onCompleteQuiz(totalScore, questions.length);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedSingle(null);
    setSelectedMulti([]);
    setIsChecked(false);
    setIsCurrentCorrect(false);
    setResults([]);
    setFinished(false);
    const first = questions[0];
    if (first?.type === 'order' && first.correctOrder) {
      setOrderedItems(deterministicShuffle(first.correctOrder, lessonId + 1));
    }
  };

  if (!questions.length) return null;

  const progressPercent = finished
    ? 100
    : Math.round(((currentIdx + (isChecked ? 1 : 0)) / questions.length) * 100);

  const finalScore = results.filter(Boolean).length;
  const finalPercent = Math.round((finalScore / questions.length) * 100);
  const passed = finalPercent >= 70;

  return (
    <section
      id="section-quiz"
      className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs"
      aria-label={`Интерактивный тест по уроку ${lessonPaddedId}`}
    >
      {/* Quiz Header */}
      <div
        className="border-b border-slate-200/80 px-5 py-4 sm:px-7 sm:py-5"
        style={{ backgroundColor: accentSoft }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-2xs"
              style={{ backgroundColor: accentHex }}
            >
              <ClipboardCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-extrabold text-slate-900 sm:text-xl">
                Интерактивный тест · Урок {lessonPaddedId}
              </h2>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
                <span className="font-mono tabular-nums">{questions.length} вопросов</span>
                <span aria-hidden="true">·</span>
                <span>Автозачёт урока от 70%</span>
                {savedResult && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono font-bold text-emerald-700 tabular-nums">
                      Лучший результат: {savedResult.bestScore}/{savedResult.totalQuestions} ({savedResult.bestPercent}%)
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          {!finished && (
            <div className="font-mono text-xs font-bold text-slate-700 tabular-nums">
              Вопрос {currentIdx + 1} из {questions.length}
            </div>
          )}
        </div>

        {/* Progress Bar */}
        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/90">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${progressPercent}%`,
              backgroundColor: finished
                ? passed
                  ? '#10B981'
                  : '#F59E0B'
                : accentHex,
            }}
          />
        </div>
      </div>

      {/* Quiz Body */}
      <div className="p-5 sm:p-7">
        {finished ? (
          <div className="space-y-6">
            <div
              className={`rounded-3xl border p-6 text-center sm:p-8 ${
                passed
                  ? 'border-emerald-200 bg-emerald-50/60'
                  : 'border-amber-200 bg-amber-50/60'
              }`}
            >
              <div
                className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl ${
                  passed
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {passed ? <Award className="h-8 w-8" /> : <Sparkles className="h-8 w-8" />}
              </div>

              <h3 className="mt-4 font-display text-2xl font-extrabold text-slate-900">
                {finalPercent === 100
                  ? 'Блестяще! Идеальный результат!'
                  : passed
                    ? `Отличная работа! Ты ответил правильно на ${finalScore} из ${questions.length} вопросов`
                    : `Хорошая попытка! Верных ответов: ${finalScore} из ${questions.length}`}
              </h3>

              <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
                {passed
                  ? 'Ты отлично разобрался в теме урока! Результат сохранён, а урок автоматически отмечен как пройденный.'
                  : 'Чтобы урок засчитался автоматически, нужно набрать от 70%. Загляни в объяснения выше и попробуй ещё раз — у тебя точно получится!'}
              </p>

              {/* Big Numeric Score Strip */}
              <div className="mx-auto mt-5 grid max-w-md grid-cols-2 gap-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="text-xs font-semibold text-slate-500">Правильных ответов</div>
                  <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900 tabular-nums">
                    {finalScore} / {questions.length}
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="text-xs font-semibold text-slate-500">Точность</div>
                  <div
                    className={`mt-1 font-mono text-2xl font-extrabold tabular-nums ${
                      passed ? 'text-emerald-600' : 'text-amber-600'
                    }`}
                  >
                    {finalPercent}%
                  </div>
                </div>
              </div>

              {/* Per-question verdict strip */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                {results.map((ok, i) => (
                  <span
                    key={i}
                    className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1 font-mono text-xs font-bold tabular-nums ${
                      ok
                        ? 'border-emerald-200 bg-white text-emerald-700'
                        : 'border-rose-200 bg-white text-rose-700'
                    }`}
                  >
                    {ok ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5" />
                    )}
                    №{i + 1}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-50"
                >
                  <RotateCcw className="h-4 w-4" />
                  Пройти тест ещё раз
                </button>

                {nextLesson && onNavigateNext && (
                  <button
                    type="button"
                    onClick={() => onNavigateNext(nextLesson.id)}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-slate-800"
                  >
                    К Уроку {nextLesson.paddedId}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Question Format Indicator + Prompt */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500">
                <span style={{ color: accentHex }}>
                  {TYPE_LABELS[currentQuestion.type]}
                </span>
                {currentQuestion.type === 'multiple' && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Выбери все подходящие варианты</span>
                  </>
                )}
                {currentQuestion.type === 'order' && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Меняй порядок стрелками ↑ / ↓</span>
                  </>
                )}
              </div>

              <h3 className="font-display text-lg font-extrabold leading-snug text-slate-900 sm:text-xl">
                {currentQuestion.prompt}
              </h3>
            </div>

            {/* Optional Inline Visual Clue for 'visual' questions */}
            {currentQuestion.visualCards && currentQuestion.visualCards.length > 0 && (
              <div
                className="rounded-2xl border p-4"
                style={{ backgroundColor: accentSoft, borderColor: accentBorder }}
              >
                {currentQuestion.visualBadge && (
                  <div className="mb-2.5 text-xs font-bold text-slate-600">
                    {currentQuestion.visualBadge}
                  </div>
                )}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {currentQuestion.visualCards.map((card, cIdx) => {
                    const toneClass =
                      card.tone === 'good'
                        ? 'border-emerald-200 bg-emerald-50/80 text-emerald-950'
                        : card.tone === 'bad'
                          ? 'border-rose-200 bg-rose-50/80 text-rose-950'
                          : card.tone === 'accent'
                            ? 'border-blue-300 bg-blue-50/80 text-blue-950'
                            : 'border-slate-200 bg-white text-slate-800';
                    return (
                      <div
                        key={cIdx}
                        className={`rounded-xl border p-3 text-xs leading-relaxed ${toneClass}`}
                      >
                        <div className="font-bold opacity-80">{card.label}</div>
                        <div className="mt-1 font-semibold">{card.value}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Answer Controls by Question Type */}
            {currentQuestion.type === 'order' ? (
              <div className="space-y-2.5">
                {orderedItems.map((stepText, idx) => {
                  const expectedAtIdx = currentQuestion.correctOrder?.[idx];
                  const stepMatches = isChecked && expectedAtIdx === stepText;
                  const stepWrong = isChecked && expectedAtIdx !== stepText;

                  return (
                    <div
                      key={`${stepText}-${idx}`}
                      className={`flex items-center gap-3 rounded-2xl border p-3.5 transition-all ${
                        stepMatches
                          ? 'border-emerald-400 bg-emerald-50/70'
                          : stepWrong
                            ? 'border-rose-300 bg-rose-50/60'
                            : 'border-slate-200 bg-slate-50/60'
                      }`}
                    >
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-extrabold text-white"
                        style={{
                          backgroundColor: stepMatches
                            ? '#059669'
                            : stepWrong
                              ? '#E11D48'
                              : accentHex,
                        }}
                      >
                        {idx + 1}
                      </span>

                      <span className="flex-1 text-sm font-medium leading-snug text-slate-900">
                        {stepText}
                      </span>

                      {!isChecked && (
                        <div className="flex shrink-0 items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => moveOrderItem(idx, -1)}
                            disabled={idx === 0}
                            aria-label="Переместить шаг выше"
                            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-35"
                          >
                            <ArrowUp className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveOrderItem(idx, 1)}
                            disabled={idx === orderedItems.length - 1}
                            aria-label="Переместить шаг ниже"
                            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-35"
                          >
                            <ArrowDown className="h-4 w-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Show exact correct sequence ONLY after checking if wrong */}
                {isChecked && !isCurrentCorrect && currentQuestion.correctOrder && (
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
                    <div className="text-xs font-extrabold text-emerald-900">
                      Правильная последовательность:
                    </div>
                    <ol className="mt-2 space-y-1.5 text-xs font-medium text-emerald-950">
                      {currentQuestion.correctOrder.map((st, idx) => (
                        <li key={idx} className="flex gap-2">
                          <span className="font-mono font-bold">{idx + 1}.</span>
                          <span>{st}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            ) : currentQuestion.type === 'multiple' ? (
              <div className="space-y-2.5">
                {(currentQuestion.options ?? []).map((opt, idx) => {
                  const picked = selectedMulti.includes(idx);
                  const isExpected = (currentQuestion.correctIndices ?? []).includes(idx);

                  let cardClass = 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/80';
                  if (!isChecked && picked) {
                    cardClass = 'border-slate-900 bg-slate-900/5 ring-2 ring-slate-900/15';
                  } else if (isChecked && isExpected) {
                    cardClass = 'border-emerald-400 bg-emerald-50/80';
                  } else if (isChecked && picked && !isExpected) {
                    cardClass = 'border-rose-300 bg-rose-50/80';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isChecked}
                      onClick={() => toggleMulti(idx)}
                      className={`flex min-h-[54px] w-full items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-left transition-all ${cardClass}`}
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 transition-colors ${
                          isChecked && isExpected
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : isChecked && picked && !isExpected
                              ? 'border-rose-500 bg-rose-500 text-white'
                              : picked
                                ? 'border-slate-900 bg-slate-900 text-white'
                                : 'border-slate-300 bg-white'
                        }`}
                      >
                        {(picked || (isChecked && isExpected)) && <Check className="h-3.5 w-3.5" />}
                      </span>
                      <span className="flex-1 text-sm font-medium leading-snug text-slate-900">
                        {opt}
                      </span>
                      {isChecked && isExpected && (
                        <span className="shrink-0 text-xs font-bold text-emerald-700">Верно</span>
                      )}
                      {isChecked && picked && !isExpected && (
                        <span className="shrink-0 text-xs font-bold text-rose-700">Лишнее</span>
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div
                className={
                  currentQuestion.type === 'boolean'
                    ? 'grid grid-cols-1 gap-3 sm:grid-cols-2'
                    : 'space-y-2.5'
                }
              >
                {(currentQuestion.options ?? []).map((opt, idx) => {
                  const picked = selectedSingle === idx;
                  const isExpected = currentQuestion.correctIndex === idx;

                  let cardClass = 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/80';
                  if (!isChecked && picked) {
                    cardClass = 'border-slate-900 bg-slate-900/5 ring-2 ring-slate-900/15';
                  } else if (isChecked && isExpected) {
                    cardClass = 'border-emerald-400 bg-emerald-50/85 scale-[1.01]';
                  } else if (isChecked && picked && !isExpected) {
                    cardClass = 'border-rose-300 bg-rose-50/85';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isChecked}
                      onClick={() => setSelectedSingle(idx)}
                      className={`flex min-h-[56px] w-full items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-left transition-all duration-150 ${cardClass}`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-extrabold transition-colors ${
                          isChecked && isExpected
                            ? 'bg-emerald-600 text-white'
                            : isChecked && picked && !isExpected
                              ? 'bg-rose-500 text-white'
                              : picked
                                ? 'bg-slate-900 text-white'
                                : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {OPTION_LETTERS[idx] ?? idx + 1}
                      </span>
                      <span className="flex-1 text-sm font-semibold leading-snug text-slate-900">
                        {opt}
                      </span>
                      {isChecked && isExpected && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                      )}
                      {isChecked && picked && !isExpected && (
                        <XCircle className="h-5 w-5 shrink-0 text-rose-500" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Instant Feedback & Explanation Banner (shown strictly AFTER checking) */}
            {isChecked && (
              <div
                className={`rounded-2xl border p-4 transition-all ${
                  isCurrentCorrect
                    ? 'border-emerald-300 bg-emerald-50/85 text-emerald-950'
                    : 'border-rose-200 bg-rose-50/85 text-rose-950'
                }`}
              >
                <div className="flex items-start gap-3">
                  {isCurrentCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                  )}
                  <div className="space-y-1">
                    <div className="font-display text-sm font-extrabold">
                      {isCurrentCorrect
                        ? currentQuestion.praise || 'Отлично! Правильный ответ!'
                        : 'Не совсем точно — давай разберёмся вместе'}
                    </div>
                    <p className="text-xs leading-relaxed opacity-90 sm:text-sm">
                      {currentQuestion.explanation}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <div className="flex items-center gap-1.5">
                {questions.map((q, idx) => {
                  const answeredVerdict = results[idx];
                  const isActive = idx === currentIdx;
                  return (
                    <span
                      key={q.id}
                      className="h-2 rounded-full transition-all"
                      style={{
                        width: isActive ? '22px' : '8px',
                        backgroundColor:
                          answeredVerdict === true
                            ? '#10B981'
                            : answeredVerdict === false
                              ? '#F43F5E'
                              : isActive
                                ? accentHex
                                : '#E2E8F0',
                      }}
                    />
                  );
                })}
              </div>

              {!isChecked ? (
                <button
                  type="button"
                  disabled={!canCheck}
                  onClick={handleCheckAnswer}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-all disabled:cursor-not-allowed disabled:opacity-40"
                  style={{ backgroundColor: accentHex }}
                >
                  Проверить ответ
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-slate-800"
                >
                  {currentIdx + 1 < questions.length
                    ? 'Следующий вопрос'
                    : 'Показать итог теста'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
