/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Trophy, RefreshCw, Sparkles, BookOpen, ChevronRight, Award, AlertCircle, Play, Check, X, ClipboardCheck } from "lucide-react";
import { QuizQuestion } from "../types";
import { Language, TRANSLATIONS } from "../translations";

const LOCAL_FALLBACKS: Record<Language, Record<string, QuizQuestion[]>> = {
  ky: {
    algebra: [
      {
        question: "Эгерде 3x + 7 = 22 болсо, x-тин мааниси канча болот?",
        options: ["3", "5", "6", "15"],
        answer: "5",
        explanation: "3x = 22 - 7 => 3x = 15 => x = 5. Абдан оңой!"
      },
      {
        question: "x² - 9 = 0 теңдемесинин тамырларын тапкыла.",
        options: ["3 гана", "-3 гана", "3 жана -3", "0 жана 9"],
        answer: "3 жана -3",
        explanation: "x² = 9 болгондуктан, x = 3 же x = -3 болот. Бул кыскача көбөйтүүнүн формуласы!"
      }
    ],
    geometry: [
      {
        question: "Тик бурчтуу үч бурчтуктун катеттери 3 см жана 4 см болсо, анын гипотенузасы канча?",
        options: ["5 см", "6 см", "7 см", "12 см"],
        answer: "5 см",
        explanation: "Пифагордун теоремасы боюнча: c² = a² + b² => c² = 3² + 4² = 9 + 16 = 25 => c = 5 см."
      }
    ],
    logic: [
      {
        question: "Үч бир туугандын ар биринин бирден карындашы бар. Бул үй-бүлөдө бардыгы болуп канча бала бар?",
        options: ["3", "4", "5", "6"],
        answer: "4",
        explanation: "Үч бир тууган эркек бала жана алардын бир жалпы карындашы бар. Бардыгы болуп 4 бала болот."
      }
    ]
  },
  ru: {
    algebra: [
      {
        question: "Если 3x + 7 = 22, чему равно значение x?",
        options: ["3", "5", "6", "15"],
        answer: "5",
        explanation: "3x = 22 - 7 => 3x = 15 => x = 5. Очень просто!"
      },
      {
        question: "Найдите корни уравнения x² - 9 = 0.",
        options: ["только 3", "только -3", "3 и -3", "0 и 9"],
        answer: "3 и -3",
        explanation: "Так как x² = 9, то x = 3 или x = -3. Это формула сокращенного умножения!"
      }
    ],
    geometry: [
      {
        question: "Если катеты прямоугольного треугольника равны 3 см и 4 см, чему равна его гипотенуза?",
        options: ["5 см", "6 см", "7 см", "12 см"],
        answer: "5 см",
        explanation: "По теореме Пифагора: c² = a² + b² => c² = 3² + 4² = 9 + 16 = 25 => c = 5 см."
      }
    ],
    logic: [
      {
        question: "У каждого из трех братьев есть одна сестра. Сколько всего детей в этой семье?",
        options: ["3", "4", "5", "6"],
        answer: "4",
        explanation: "Три брата и одна общая сестра. Всего в семье 4 ребенка."
      }
    ]
  },
  en: {
    algebra: [
      {
        question: "If 3x + 7 = 22, what is the value of x?",
        options: ["3", "5", "6", "15"],
        answer: "5",
        explanation: "3x = 22 - 7 => 3x = 15 => x = 5. Very easy!"
      },
      {
        question: "Find the roots of the equation x² - 9 = 0.",
        options: ["only 3", "only -3", "3 and -3", "0 and 9"],
        answer: "3 and -3",
        explanation: "Since x² = 9, x = 3 or x = -3. This is a difference of squares!"
      }
    ],
    geometry: [
      {
        question: "If the legs of a right-angled triangle are 3 cm and 4 cm, what is its hypotenuse?",
        options: ["5 cm", "6 cm", "7 cm", "12 cm"],
        answer: "5 cm",
        explanation: "By Pythagorean theorem: c² = a² + b² => c² = 3² + 4² = 9 + 16 = 25 => c = 5 cm."
      }
    ],
    logic: [
      {
        question: "Each of three brothers has one sister. How many children are there in the family in total?",
        options: ["3", "4", "5", "6"],
        answer: "4",
        explanation: "Three brothers and one common sister. In total, there are 4 children."
      }
    ]
  }
};

export default function MathQuiz({ language }: { language: Language }) {
  const t = TRANSLATIONS[language];
  const [category, setCategory] = useState<string | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  const startQuiz = async (selectedCategory: string) => {
    setCategory(selectedCategory);
    setIsLoading(true);
    setQuizFinished(false);
    setCurrentIndex(0);
    setScore(0);
    setSelectedOption(null);
    setHasSubmitted(false);

    try {
      const response = await fetch("/api/generate-quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category: selectedCategory, language: language })
      });
      const data = await response.json();
      if (data.questions && data.questions.length > 0) {
        setQuestions(data.questions);
      } else {
        setQuestions(LOCAL_FALLBACKS[language][selectedCategory] || LOCAL_FALLBACKS[language].algebra);
      }
    } catch (e) {
      console.error("Quiz Fetch Error:", e);
      setQuestions(LOCAL_FALLBACKS[language][selectedCategory] || LOCAL_FALLBACKS[language].algebra);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOptionSelect = (option: string) => {
    if (hasSubmitted) return;
    setSelectedOption(option);
  };

  const handleSubmitAnswer = () => {
    if (!selectedOption || hasSubmitted) return;
    setHasSubmitted(true);

    const currentQuestion = questions[currentIndex];
    if (selectedOption === currentQuestion.answer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setHasSubmitted(false);
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setCategory(null);
    setQuestions([]);
    setCurrentIndex(0);
    setSelectedOption(null);
    setHasSubmitted(false);
    setScore(0);
    setQuizFinished(false);
  };

  const getLocalizedCategoryName = (cat: string | null) => {
    if (cat === "algebra") return t.quizCatAlgebraTitle;
    if (cat === "geometry") return t.quizCatGeometryTitle;
    if (cat === "logic") return t.quizCatLogicTitle;
    return "";
  };

  return (
    <div id="math-quiz" className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[32px] shadow-2xl overflow-hidden transition-all text-white">
      {/* Quiz Top bar */}
      <div className="bg-gradient-to-r from-indigo-950/80 via-slate-900/80 to-teal-950/80 p-5 border-b border-white/10 text-white flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-indigo-600 text-white rounded-xl">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm md:text-lg tracking-tight">
              {t.quizTitle}
            </h3>
            <p className="text-teal-400 text-[11px] md:text-xs">
              {t.quizSubtitle}
            </p>
          </div>
        </div>
        {category && (
          <button
            onClick={resetQuiz}
            className="text-xs bg-white/5 border border-white/10 hover:bg-white/10 px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" /> {t.quizReset}
          </button>
        )}
      </div>

      {/* Main Container */}
      <div className="p-6 bg-slate-950/30 min-h-[350px] flex flex-col justify-center text-white">
        {/* Step 1: Select Category */}
        {!category && !isLoading && (
          <div className="text-center space-y-6 py-4">
            <div className="max-w-md mx-auto space-y-2">
              <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-semibold px-2.5 py-1 rounded-full">
                {t.quizSelectCategoryBadge}
              </span>
              <h4 className="text-white font-bold text-xl md:text-2xl">{t.quizSelectCategoryTitle}</h4>
              <p className="text-slate-300 text-sm">
                {t.quizSelectCategoryDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
              <button
                onClick={() => startQuiz("algebra")}
                className="bg-white/5 border border-white/10 hover:border-indigo-500/30 hover:bg-white/10 p-5 rounded-2xl shadow-sm text-left transition-all group hover:-translate-y-1 hover:shadow-lg cursor-pointer"
              >
                <div className="w-10 h-10 bg-indigo-500/10 text-indigo-300 rounded-xl flex items-center justify-center mb-3 font-bold text-lg font-serif group-hover:scale-110 transition-transform">
                  x
                </div>
                <h5 className="font-bold text-white text-lg">{t.quizCatAlgebraTitle}</h5>
                <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                  {t.quizCatAlgebraDesc}
                </p>
              </button>

              <button
                onClick={() => startQuiz("geometry")}
                className="bg-white/5 border border-white/10 hover:border-teal-500/30 hover:bg-white/10 p-5 rounded-2xl shadow-sm text-left transition-all group hover:-translate-y-1 hover:shadow-lg cursor-pointer"
              >
                <div className="w-10 h-10 bg-teal-500/10 text-teal-300 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  ▲
                </div>
                <h5 className="font-bold text-white text-lg">{t.quizCatGeometryTitle}</h5>
                <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                  {t.quizCatGeometryDesc}
                </p>
              </button>

              <button
                onClick={() => startQuiz("logic")}
                className="bg-white/5 border border-white/10 hover:border-purple-500/30 hover:bg-white/10 p-5 rounded-2xl shadow-sm text-left transition-all group hover:-translate-y-1 hover:shadow-lg cursor-pointer"
              >
                <div className="w-10 h-10 bg-purple-500/10 text-purple-300 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  💡
                </div>
                <h5 className="font-bold text-white text-lg">{t.quizCatLogicTitle}</h5>
                <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                  {t.quizCatLogicDesc}
                </p>
              </button>
            </div>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="text-center space-y-4 py-8">
            <div className="inline-block relative">
              <div className="w-16 h-16 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin"></div>
              <Sparkles className="w-6 h-6 text-amber-400 absolute top-5 left-5 animate-pulse" />
            </div>
            <div className="space-y-1">
              <p className="text-slate-200 font-semibold text-lg">{t.quizLoadingTitle}</p>
              <p className="text-slate-400 text-xs animate-pulse">{t.quizLoadingDesc}</p>
            </div>
          </div>
        )}

        {/* Step 2: Quiz Ongoing */}
        {category && !isLoading && !quizFinished && questions.length > 0 && (
          <div className="max-w-2xl mx-auto w-full space-y-6">
            {/* Header progress bar */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs md:text-sm font-semibold text-slate-400">
                <span className="uppercase tracking-wider">{t.quizQuestionProgress}: {getLocalizedCategoryName(category)}</span>
                <span>{t.quizQuestionProgress} {currentIndex + 1} / {questions.length}</span>
              </div>
              <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-indigo-500 h-2 transition-all duration-300"
                  style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Question card */}
            <div className="bg-slate-900/60 rounded-2xl p-5 md:p-6 border border-white/10 shadow-sm space-y-4">
              <h4 className="text-white font-bold text-base md:text-lg leading-relaxed">
                {questions[currentIndex].question}
              </h4>

              {/* Options Grid */}
              <div className="grid grid-cols-1 gap-3">
                {questions[currentIndex].options.map((option, idx) => {
                  const isSelected = selectedOption === option;
                  const isCorrectAnswer = option === questions[currentIndex].answer;
                  let btnStyle = "border-white/10 bg-white/5 hover:bg-white/10 hover:border-indigo-500/30 text-slate-300 cursor-pointer";

                  if (hasSubmitted) {
                    if (isCorrectAnswer) {
                      btnStyle = "border-emerald-500 bg-emerald-950/40 text-emerald-300 font-semibold";
                    } else if (isSelected) {
                      btnStyle = "border-rose-500 bg-rose-950/40 text-rose-300";
                    } else {
                      btnStyle = "border-white/5 bg-slate-950/40 text-slate-500 opacity-60";
                    }
                  } else if (isSelected) {
                    btnStyle = "border-indigo-500 bg-indigo-950/40 text-indigo-200 font-semibold shadow-sm";
                  }

                  return (
                    <button
                      key={idx}
                      disabled={hasSubmitted}
                      onClick={() => handleOptionSelect(option)}
                      className={`w-full p-4 rounded-xl border text-left text-sm md:text-base transition-all flex items-center justify-between ${btnStyle}`}
                    >
                      <span>{option}</span>
                      {hasSubmitted && isCorrectAnswer && <Check className="w-5 h-5 text-emerald-400 shrink-0" />}
                      {hasSubmitted && isSelected && !isCorrectAnswer && <X className="w-5 h-5 text-rose-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex justify-end">
                {!hasSubmitted ? (
                  <button
                    onClick={handleSubmitAnswer}
                    disabled={!selectedOption}
                    className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-xl text-sm md:text-base transition-all flex items-center gap-1.5 shadow-md shadow-indigo-600/10 cursor-pointer"
                  >
                    {t.quizCheckAnswer} <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={handleNextQuestion}
                    className="px-6 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-semibold rounded-xl text-sm md:text-base transition-all flex items-center gap-1.5 shadow-md cursor-pointer"
                  >
                    {currentIndex + 1 < questions.length ? t.quizNextQuestion : t.quizFinishQuiz} <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Explanation card */}
            {hasSubmitted && (
              <div className="bg-indigo-950/30 border border-indigo-500/20 rounded-2xl p-5 space-y-2">
                <div className="flex items-center gap-1.5 text-indigo-300 font-bold text-sm">
                  <BookOpen className="w-4 h-4" /> {t.quizExplanationHeader}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {questions[currentIndex].explanation}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Step 3: Finished / Certificate display */}
        {quizFinished && (
          <div className="max-w-xl mx-auto w-full space-y-6 py-4 text-center">
            <div className="space-y-2">
              <div className="inline-flex p-3 bg-amber-500/20 text-amber-300 border border-amber-500/35 rounded-full animate-bounce">
                <Award className="w-8 h-8" />
              </div>
              <h4 className="text-white font-bold text-2xl">{t.quizCongratulations}</h4>
              <p className="text-slate-300 text-sm">
                {t.quizSubtitle}
              </p>
            </div>

            {/* Score display */}
            <div className="bg-slate-900/80 border border-white/10 rounded-2xl p-5 shadow-sm max-w-sm mx-auto flex items-center justify-around">
              <div>
                <p className="text-slate-400 text-xs uppercase font-semibold">{t.quizScoreCorrect}</p>
                <p className="text-white font-bold text-2xl md:text-3xl mt-1">{score} / {questions.length}</p>
              </div>
              <div className="w-px h-12 bg-white/10"></div>
              <div>
                <p className="text-slate-400 text-xs uppercase font-semibold">{t.quizScoreSuccessPercent}</p>
                <p className="text-teal-400 font-bold text-2xl md:text-3xl mt-1">
                  {Math.round((score / questions.length) * 100)}%
                </p>
              </div>
            </div>

            {/* Digital Certificate */}
            <div className="border-4 border-amber-500/50 bg-slate-900/95 p-6 md:p-8 rounded-2xl shadow-md relative overflow-hidden text-left mx-auto max-w-md">
              {/* Decorative items */}
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-amber-400/10 rounded-full"></div>
              <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-teal-500/10 rounded-full"></div>

              <div className="border-2 border-dashed border-amber-500/30 p-4 space-y-4">
                <div className="text-center space-y-1">
                  <h5 className="font-serif italic text-amber-400 font-bold text-sm md:text-base">{t.quizCertHeader}</h5>
                  <p className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider">{t.quizCertBe}</p>
                </div>

                <div className="text-center py-2 border-b border-white/10">
                  <p className="font-bold text-white text-base md:text-lg underline underline-offset-4 decoration-amber-400">
                    {t.quizCertHolder}
                  </p>
                </div>

                <div className="text-xs text-slate-300 text-center leading-relaxed px-2">
                  {t.quizCertBe} <span className="font-semibold text-white">{getLocalizedCategoryName(category)}</span> {t.quizCertBody}
                </div>

                <div className="flex justify-between items-end pt-4 text-[10px]">
                  <div>
                    <p className="text-slate-400 font-medium">{t.quizCertDate}</p>
                    <p className="font-semibold text-white">{new Date().toLocaleDateString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-slate-400 font-medium">{t.quizCertTeacher}</p>
                    <p className="font-semibold text-white font-serif">К. И. Кадырова</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center gap-3">
              <button
                onClick={resetQuiz}
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-sm transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" /> {t.quizCertChooseOther}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
