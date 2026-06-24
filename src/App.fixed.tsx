import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QUESTIONS, RESULTS_STYLES } from './questions';
import { PathwayMap } from './components/PathwayMap';
import { Framework, AnswerLetter, Question } from './types';
const monsterLogo = '/src/assets/images/monster_logo_1782169101115.jpg';

import {
  Sparkles,
  Heart,
  Shield,
  Search,
  Award,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Compass,
  CheckCircle2,
  FileText,
  Flame,
} from 'lucide-react';

const CHILD_MAP = new Map<number, [number, number?]>([
  [0, [1, 2]],
  [1, [3, 4]],
  [2, [5, 6]],
  [3, [7, 8]],
  [4, [9, 10]],
  [5, [10, 11]],
  [6, [12, 13]],
  [7, [15, 16]],
  [8, [16, 17]],
  [9, [17, 18]],
  [10, [18, 19]],
  [11, [15, 19]],
  [12, [16, 18]],
  [13, [17, 19]],
  [14, [17, 19]],
]);

const pickChild = (letter?: AnswerLetter) => (letter === 'B' ? 1 : 0);

export default function App() {
  // Game States: 'welcome' | 'quiz' | 'results'
  const [gameState, setGameState] = useState<'welcome' | 'quiz' | 'results'>('welcome');

  // The map node is now the source of truth for which question is shown.
  const [currentNodeIndex, setCurrentNodeIndex] = useState<number>(0);

  // Track selected framework for each question ID.
  const [answers, setAnswers] = useState<Record<number, Framework>>({});

  // Track selected answer letter for each question ID.
  const [answersLetter, setAnswersLetter] = useState<Record<number, AnswerLetter>>({});

  const [showFullMatrix, setShowFullMatrix] = useState<boolean>(false);
  const [showResultReveal, setShowResultReveal] = useState<boolean>(false);
  const [revealedStyle, setRevealedStyle] = useState<Framework | null>(null);

  const questionByNode = useMemo(() => {
    return new Map<number, Question>(QUESTIONS.map(q => [q.nodeId, q]));
  }, []);

  const currentQuestion = questionByNode.get(currentNodeIndex) ?? QUESTIONS[0];

  const route = useMemo(() => {
    const nextRoute = [0];

    while (nextRoute.length < 5) {
      const currentNode = nextRoute[nextRoute.length - 1];
      const question = questionByNode.get(currentNode);
      const choices = CHILD_MAP.get(currentNode);
      const letter = question ? answersLetter[question.id] : undefined;

      if (!choices || !letter) break;

      nextRoute.push(choices[pickChild(letter)] ?? choices[0]);
    }

    return nextRoute;
  }, [answersLetter, questionByNode]);

  const answeredRouteQuestions = useMemo(() => {
    return route
      .map(nodeId => questionByNode.get(nodeId))
      .filter((q): q is Question => Boolean(q))
      .filter(q => answersLetter[q.id] !== undefined);
  }, [route, questionByNode, answersLetter]);

  const answeredCount = answeredRouteQuestions.length;
  const totalPathQuestions = 5;

  const isQuizCompleted = useMemo(() => {
    return answeredCount >= totalPathQuestions;
  }, [answeredCount]);

  const handleSelectOption = (questionId: number, letter: AnswerLetter, framework: Framework) => {
    setAnswers(prev => ({ ...prev, [questionId]: framework }));
    setAnswersLetter(prev => ({ ...prev, [questionId]: letter }));
  };

  const handleNext = () => {
    const selectedAnswerLetter = answersLetter[currentQuestion.id];
    if (!selectedAnswerLetter) return;

    const choices = CHILD_MAP.get(currentNodeIndex);

    if (!choices || answeredCount >= totalPathQuestions) {
      setGameState('results');
      return;
    }

    const nextNode = choices[pickChild(selectedAnswerLetter)] ?? choices[0];
    setCurrentNodeIndex(nextNode);
  };

  const handlePrev = () => {
    const currentRouteIndex = route.indexOf(currentNodeIndex);

    if (currentRouteIndex > 0) {
      setCurrentNodeIndex(route[currentRouteIndex - 1]);
      return;
    }

    if (currentNodeIndex !== 0) {
      setCurrentNodeIndex(0);
    }
  };

  const handleNavigateToQuestion = (nodeIndex: number) => {
    setCurrentNodeIndex(nodeIndex);
    setShowResultReveal(false);
    setRevealedStyle(null);

    if (gameState === 'results') {
      setGameState('quiz');
    }
  };

  const scoreBreakdown = useMemo(() => {
    const counts: Record<Framework, number> = {
      Care: 0,
      Justice: 0,
      Critique: 0,
      Profession: 0,
    };

    answeredRouteQuestions.forEach(q => {
      const framework = answers[q.id];
      if (framework) {
        counts[framework] = (counts[framework] || 0) + 1;
      }
    });

    const denominator = Math.max(answeredRouteQuestions.length, 1);

    const percentages = {
      Care: Math.round((counts.Care / denominator) * 100),
      Justice: Math.round((counts.Justice / denominator) * 100),
      Critique: Math.round((counts.Critique / denominator) * 100),
      Profession: Math.round((counts.Profession / denominator) * 100),
    };

    let maxVal = -1;
    let dominantStyles: Framework[] = [];

    (Object.keys(counts) as Framework[]).forEach(style => {
      if (counts[style] > maxVal) {
        maxVal = counts[style];
        dominantStyles = [style];
      } else if (counts[style] === maxVal) {
        dominantStyles.push(style);
      }
    });

    return { counts, percentages, dominantStyles, maxVal };
  }, [answers, answeredRouteQuestions]);

  const primaryResultStyle = useMemo<Framework>(() => {
    return scoreBreakdown.dominantStyles[0] ?? 'Care';
  }, [scoreBreakdown]);

  const handleRevealResults = () => {
    setRevealedStyle(primaryResultStyle);
    setShowResultReveal(true);
  };

  const handleOpenResultsMetrics = () => {
    setShowResultReveal(false);
    setGameState('results');
  };

  const handleRestart = () => {
    setAnswers({});
    setAnswersLetter({});
    setCurrentNodeIndex(0);
    setGameState('welcome');
    setShowFullMatrix(false);
    setShowResultReveal(false);
    setRevealedStyle(null);
  };

  const getStyleIcon = (framework: Framework, size = 18) => {
    switch (framework) {
      case 'Care':
        return <Heart size={size} className="text-pink-500 fill-pink-100" />;
      case 'Justice':
        return <Shield size={size} className="text-blue-500 fill-blue-100" />;
      case 'Critique':
        return <Search size={size} className="text-teal-600" />;
      case 'Profession':
        return <Award size={size} className="text-amber-500 fill-amber-100" />;
    }
  };

  const selectedAnswerLetter = answersLetter[currentQuestion.id];
  const currentRoutePosition = Math.max(route.indexOf(currentNodeIndex), 0) + 1;

  return (
    <div id="root-container" className="min-h-screen bg-[#0b1020] text-slate-900 font-sans selection:bg-pink-300 antialiased flex flex-col justify-between">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-16 left-6 w-28 h-28 bg-pink-300 border-4 border-slate-900 rounded-full opacity-25 rotate-12"></div>
        <div className="absolute bottom-16 right-8 w-36 h-20 bg-teal-300 border-4 border-slate-900 opacity-25 -rotate-6"></div>
        <div className="absolute top-1/2 right-1/4 text-6xl font-mono font-black text-slate-900/5 rotate-12">OMG!</div>
      </div>

      <header id="main-header" className="relative z-10 bg-white border-b-4 border-slate-900 px-6 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-pink-500 border-2 border-slate-900 p-1.5 rounded rotate-[-2deg] hidden sm:block">
            <Flame className="text-white fill-white" size={20} />
          </div>

          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider font-extrabold text-pink-600 block">
              Mathur & Corley’s Zine Edition
            </span>
            <h1 className="font-mono font-black text-lg md:text-xl text-slate-900 tracking-tight flex items-center gap-2">
              The Social Media Monster
              <span className="text-xs font-mono bg-indigo-100 border border-indigo-300 text-indigo-700 px-1.5 py-0.5 rounded uppercase font-bold">
                Quiz
              </span>
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {gameState !== 'welcome' && (
            <button
              id="restart-btn-header"
              onClick={handleRestart}
              className="bg-red-100 border-2 border-slate-900 hover:bg-red-200 text-red-800 font-mono font-bold text-xs py-1.5 px-3 rounded-lg flex items-center gap-1 transition-all"
            >
              <RotateCcw size={12} /> Reset
            </button>
          )}
        </div>
      </header>

      <main id="main-stage" className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-4 py-6 md:py-10 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {gameState === 'welcome' && (
            <motion.div
              key="welcome-screen"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
                <div className="relative bg-teal-300 border-4 border-slate-900 p-4 rounded-3xl shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] rotate-[-1.5deg] max-w-sm w-full">
                  <div className="absolute top-2 -left-6 bg-pink-500 text-white font-mono font-black text-xs px-3 py-1.5 rounded uppercase border-2 border-slate-900 rotate-[-12deg] shadow-sm tracking-wider">
                    WTF IS MY STYLE?!
                  </div>
                  <div className="absolute -bottom-3 -right-3 bg-yellow-400 text-slate-900 font-mono font-black text-[10px] px-2.5 py-1 rounded uppercase border-2 border-slate-900 rotate-[8deg] shadow-sm tracking-wider">
                    ★ 100% LEGIT ETHICAL TRULY ★
                  </div>

                  <img
                    src={monsterLogo}
                    alt="Social Media Monster Illustration"
                    className="w-full h-auto object-cover rounded-2xl border-4 border-slate-900 bg-white"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
                <span className="font-mono text-xs font-black uppercase text-pink-500 bg-pink-50 border-2 border-pink-500 px-3 py-1 rounded-full w-fit tracking-widest animate-pulse">
                  Hallway Drama & Wifi Blackouts
                </span>

                <div className="space-y-2">
                  <h2 className="font-mono font-black text-4xl md:text-5xl text-slate-900 tracking-tight leading-none uppercase">
                    The Social Media Monster: <br className="hidden md:inline" />
                    <span className="text-pink-500 block underline decoration-yellow-400 decoration-wavy py-1">
                      What’s Your Banishing Style?
                    </span>
                  </h2>
                </div>

                <p className="text-slate-700 text-base md:text-lg leading-relaxed max-w-xl">
                  The <strong className="text-slate-900">Social Media Monster</strong> is feeding on notification loops, hallway gossip, and school doom-scrolling.
                  Navigate a chaotic school day plagued by the beast and discover which <strong>ethical leadership framework</strong> guides your decision-making.
                </p>

                <div className="pt-2">
                  <motion.button
                    id="start-quiz-button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setGameState('quiz')}
                    className="w-full sm:w-auto bg-slate-900 border-4 border-slate-900 text-white hover:bg-slate-800 font-mono font-black text-lg py-4 px-8 rounded-2xl shadow-[6px_6px_0px_0px_rgba(236,72,153,1)] transition-all cursor-pointer flex items-center justify-center gap-3"
                  >
                    Banish the Monster Now! <ArrowRight size={22} className="text-yellow-300" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}

          {gameState === 'quiz' && (
            <motion.div
              key="quiz-screen"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-5 xl:col-span-4">
                <PathwayMap
                  questions={QUESTIONS}
                  currentNodeIndex={currentNodeIndex}
                  answers={answers}
                  answersLetter={answersLetter}
                  onNavigate={handleNavigateToQuestion}
                  isCompleted={isQuizCompleted}
                  onViewResults={handleRevealResults}
                  showResultReveal={showResultReveal}
                  revealedStyle={revealedStyle}
                  resultStyleData={revealedStyle ? RESULTS_STYLES[revealedStyle] : null}
                  onOpenResultsMetrics={handleOpenResultsMetrics}
                />
              </div>

              <div className="lg:col-span-7 xl:col-span-8 flex flex-col space-y-6">
                <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 md:p-8 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] relative overflow-hidden">
                  <div className="absolute top-0 right-0 bg-slate-900 text-white font-mono text-[9px] font-black px-4 py-1.5 uppercase rounded-bl-xl tracking-widest">
                    Map Node #{currentQuestion.nodeId} • Scenario {currentRoutePosition} of {totalPathQuestions}
                  </div>

                  <span className="font-mono text-xs font-black uppercase text-indigo-600 block mb-1">
                    The Narrative Chapter
                  </span>

                  <h2 className="font-mono font-black text-2xl md:text-3xl text-slate-800 mb-6 flex items-start gap-2.5">
                    {currentQuestion.title}
                  </h2>

                  <div className="bg-indigo-50 border-2 border-slate-900 rounded-2xl p-4 md:p-6 mb-8 relative">
                    <span className="absolute -top-3 left-4 bg-yellow-300 border-2 border-slate-900 text-slate-900 font-mono text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase shadow-sm">
                      hallway memo
                    </span>
                    <p className="text-slate-800 text-base md:text-lg leading-relaxed pt-2">
                      {currentQuestion.scenario}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <p className="font-mono text-xs text-slate-500 uppercase font-bold tracking-wider">
                      Select your primary response style:
                    </p>

                    <div className="grid grid-cols-1 gap-3.5">
                      {currentQuestion.options.map(option => {
                        const isSelected = selectedAnswerLetter === option.letter;

                        let cardColor = 'bg-white hover:bg-neutral-50 border-slate-900 hover:scale-[1.005]';
                        let activeBadge = 'bg-slate-100 text-slate-800 border-slate-900';

                        if (isSelected) {
                          cardColor = 'bg-indigo-50 border-indigo-600 ring-2 ring-indigo-600 shadow-[2px_2px_0px_0px_rgba(79,70,229,1)]';
                          activeBadge = 'bg-indigo-600 text-white border-indigo-600';
                        }

                        return (
                          <motion.button
                            id={`option-btn-${currentQuestion.id}-${option.letter}`}
                            key={`option-${option.letter}`}
                            onClick={() => handleSelectOption(currentQuestion.id, option.letter, option.type)}
                            className={`w-full text-left p-4 rounded-xl border-2 flex items-start gap-4 transition-all duration-200 cursor-pointer ${cardColor}`}
                            whileTap={{ scale: 0.99 }}
                          >
                            <span className={`w-8 h-8 rounded-lg border-2 font-mono font-black text-sm flex items-center justify-center shrink-0 ${activeBadge}`}>
                              {option.letter}
                            </span>

                            <div className="flex-1">
                              <p className="text-[14px] md:text-[15px] font-medium text-slate-800 leading-snug">
                                {option.text}
                              </p>
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-8 pt-5 border-t-2 border-slate-100">
                    <button
                      id="prev-btn"
                      onClick={handlePrev}
                      disabled={currentNodeIndex === 0}
                      className={`font-mono text-xs font-bold py-2.5 px-4 rounded-lg flex items-center gap-1.5 transition-all border-2 ${
                        currentNodeIndex === 0
                          ? 'border-slate-200 text-slate-300 cursor-not-allowed bg-slate-50'
                          : 'border-slate-900 hover:bg-slate-50 text-slate-900 cursor-pointer'
                      }`}
                    >
                      <ArrowLeft size={14} /> Back
                    </button>

                    <div className="flex gap-1.5">
                      {Array.from({ length: totalPathQuestions }).map((_, i) => (
                        <div
                          key={`indicator-pill-${i}`}
                          className={`h-2.5 rounded-full transition-all duration-300 ${
                            i === currentRoutePosition - 1
                              ? 'w-6 bg-pink-500 border border-slate-900'
                              : i < answeredCount
                              ? 'w-2.5 bg-slate-800'
                              : 'w-2.5 bg-slate-200'
                          }`}
                        />
                      ))}
                    </div>

                    <button
                      id="next-btn"
                      onClick={handleNext}
                      disabled={!selectedAnswerLetter}
                      className={`font-mono text-xs font-bold py-2.5 px-5 rounded-lg flex items-center gap-1.5 transition-all border-2 ${
                        !selectedAnswerLetter
                          ? 'border-slate-200 text-slate-300 cursor-not-allowed bg-slate-50'
                          : 'border-slate-900 bg-slate-900 text-white hover:bg-slate-800 cursor-pointer'
                      }`}
                    >
                      {answeredCount >= totalPathQuestions ? (
                        <span className="flex items-center gap-1 text-yellow-300">
                          See Results <CheckCircle2 size={14} />
                        </span>
                      ) : (
                        <span className="flex items-center gap-1">
                          Next <ArrowRight size={14} />
                        </span>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {gameState === 'results' && (
            <motion.div
              key="results-screen"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="space-y-8"
            >
              <div className="bg-slate-900 text-white border-4 border-slate-900 rounded-3xl p-6 md:p-8 shadow-[6px_6px_0px_0px_rgba(236,72,153,1)] text-center relative overflow-hidden">
                <div className="absolute top-[-20px] left-[-20px] w-48 h-48 bg-purple-500 rounded-full mix-blend-multiply opacity-20 filter blur-2xl pointer-events-none"></div>
                <div className="absolute bottom-[-20px] right-[-20px] w-48 h-48 bg-teal-500 rounded-full mix-blend-multiply opacity-20 filter blur-2xl pointer-events-none"></div>

                <span className="font-mono text-xs font-black uppercase text-yellow-300 tracking-widest block mb-2 animate-bounce">
                  ★ CONGRATS! SCHOOL SAVED ★
                </span>

                <h2 className="font-mono font-black text-3xl md:text-5xl uppercase tracking-tight text-white mb-2">
                  What's Your Banishing Style?
                </h2>
                <p className="text-slate-300 font-mono text-xs max-w-md mx-auto">
                  The results are in! Based on your 5 corridor decisions, your primary ethical banishing archetype is...
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                <div className="lg:col-span-8 flex flex-col justify-between">
                  {scoreBreakdown.dominantStyles.map((styleId, primaryIdx) => {
                    const styleData = RESULTS_STYLES[styleId];
                    const count = scoreBreakdown.counts[styleId];
                    const pct = scoreBreakdown.percentages[styleId];

                    return (
                      <div
                        id={`primary-profile-card-${styleId}`}
                        key={`profile-${styleId}`}
                        className="bg-white border-4 border-slate-900 rounded-3xl p-6 md:p-8 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] h-full relative overflow-hidden flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                            <span className="font-mono text-xs bg-slate-900 text-white font-extrabold px-3 py-1 rounded-full uppercase tracking-widest">
                              {primaryIdx === 0 && scoreBreakdown.dominantStyles.length > 1 ? '🔥 TIE ARCHETYPE' : '🏆 DOMINANT STYLE'}
                            </span>
                            <div className="flex items-center gap-1 bg-amber-100 border border-amber-300 text-amber-700 font-mono text-xs font-black px-2.5 py-1 rounded-lg">
                              <Sparkles size={13} className="fill-amber-300" /> Score: {count}/{totalPathQuestions} ({pct}%)
                            </div>
                          </div>

                          <div className="mb-6 flex items-center gap-4 border-b-4 border-dashed border-slate-100 pb-5">
                            <div className="border-4 border-slate-900 p-4 rounded-2xl shadow-sm rotate-[-3deg]" style={{ backgroundColor: styleData.color + '1A', borderColor: styleData.color }}>
                              {getStyleIcon(styleId, 36)}
                            </div>
                            <div>
                              <h3 className="font-mono font-black text-3xl md:text-4xl text-slate-900 uppercase tracking-tight">
                                {styleData.name}
                              </h3>
                              <p className="font-mono text-xs font-bold text-slate-500 uppercase mt-0.5" style={{ color: styleData.color }}>
                                {styleData.tagline}
                              </p>
                            </div>
                          </div>

                          <div className="bg-neutral-50 border-2 border-slate-900 rounded-2xl p-4 md:p-6 mb-6">
                            <h4 className="font-mono text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-2">
                              Your Ethical Blueprint:
                            </h4>
                            <p className="text-slate-800 text-base md:text-[17px] leading-relaxed font-medium">
                              "{styleData.description}"
                            </p>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 text-sm">
                            <div className="bg-green-50 border-2 border-green-800 rounded-xl p-4 text-green-950">
                              <span className="font-mono text-xs font-black text-green-800 uppercase block mb-1">
                                Core Strengths
                              </span>
                              <p className="font-medium leading-relaxed">{styleData.strength}</p>
                            </div>

                            <div className="bg-amber-50 border-2 border-amber-800 rounded-xl p-4 text-amber-950">
                              <span className="font-mono text-xs font-black text-amber-800 uppercase block mb-1">
                                Underlooked Risks
                              </span>
                              <p className="font-medium leading-relaxed">{styleData.risk}</p>
                            </div>
                          </div>

                          <div className="bg-slate-900 text-white rounded-xl p-4 font-mono text-center border-2 border-slate-900">
                            <span className="text-[10px] text-yellow-300 font-extrabold uppercase tracking-widest block mb-0.5">
                              BANISHING MOTTO:
                            </span>
                            <p className="font-bold text-sm md:text-base">"{styleData.motto}"</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="lg:col-span-4 flex flex-col justify-between">
                  <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] h-full flex flex-col justify-between">
                    <div>
                      <div className="border-b-2 border-dashed border-slate-100 pb-3 mb-5">
                        <span className="font-mono text-xs font-black uppercase text-indigo-600 block">
                          The Scoreboard
                        </span>
                        <h3 className="font-mono font-black text-xl text-slate-950 uppercase">
                          Ethics Spectrum
                        </h3>
                      </div>

                      <div className="space-y-5">
                        {(Object.keys(RESULTS_STYLES) as Framework[]).map(styleId => {
                          const styleInfo = RESULTS_STYLES[styleId];
                          const score = scoreBreakdown.counts[styleId];
                          const pct = scoreBreakdown.percentages[styleId];
                          const isDominant = scoreBreakdown.dominantStyles.includes(styleId);

                          return (
                            <div key={`score-bar-${styleId}`} className="space-y-1.5">
                              <div className="flex items-center justify-between font-mono text-xs font-bold text-slate-700">
                                <span className="flex items-center gap-1.5">
                                  {getStyleIcon(styleId, 14)}
                                  <span className={isDominant ? 'text-slate-950 font-black' : ''}>{styleInfo.name}</span>
                                </span>
                                <span>{score} / {totalPathQuestions} ({pct}%)</span>
                              </div>

                              <div className="w-full bg-slate-100 rounded-full h-4 border-2 border-slate-900 overflow-hidden relative shadow-sm">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${pct}%` }}
                                  transition={{ duration: 0.8, ease: 'easeOut' }}
                                  className="h-full rounded-full"
                                  style={{ backgroundColor: styleInfo.color }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="border-t-2 border-dashed border-slate-100 mt-6 pt-5 space-y-3 font-mono text-[11px] text-slate-600">
                        <p className="font-bold text-xs text-slate-800 uppercase tracking-wider">
                          Quick Characteristics
                        </p>
                        <ul className="space-y-2">
                          <li className="flex items-start gap-2">
                            <span className="text-pink-500 font-bold shrink-0">❤ Care:</span> Focuses on people, pain, restorative trust first.
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-blue-500 font-bold shrink-0">🛡 Justice:</span> Demands equal enforcement and equal protections.
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-teal-600 font-bold shrink-0">🔍 Critique:</span> Questions bias, power centers, and hidden structural gaps.
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-amber-500 font-bold shrink-0">🏆 Profession:</span> Adheres to protocols, benchmarks, and functional standards.
                          </li>
                        </ul>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-slate-100 flex flex-col gap-2">
                      <button
                        id="restart-quiz-btn"
                        onClick={handleRestart}
                        className="w-full bg-slate-950 hover:bg-slate-800 text-white font-mono font-bold py-3 px-4 rounded-xl border-2 border-slate-950 cursor-pointer flex items-center justify-center gap-2 shadow-sm transition-all"
                      >
                        <RotateCcw size={16} /> Banish Again (Restart)
                      </button>

                      <button
                        id="toggle-matrix-btn"
                        onClick={() => setShowFullMatrix(!showFullMatrix)}
                        className="w-full bg-white hover:bg-slate-50 text-slate-900 font-mono font-bold py-3 px-4 rounded-xl border-2 border-slate-900 cursor-pointer flex items-center justify-center gap-2 shadow-sm transition-all"
                      >
                        <Compass size={16} /> {showFullMatrix ? 'Hide Blueprint Matrix' : 'View Blueprint Matrix'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {showFullMatrix && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white border-4 border-slate-900 rounded-3xl p-6 md:p-8 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]"
                >
                  <div className="border-b-2 border-dashed border-slate-100 pb-3 mb-5 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-mono text-xs font-black uppercase text-indigo-600 block">
                        Leadership Frameworks Manual
                      </span>
                      <h3 className="font-mono font-black text-2xl text-slate-950 uppercase flex items-center gap-2">
                        <FileText size={20} className="text-indigo-600" /> "The Ban-ish Blueprint" Matrix
                      </h3>
                    </div>
                    <span className="font-mono text-[10px] bg-slate-900 text-white font-bold px-2 py-1 rounded">
                      Your Answered Path
                    </span>
                  </div>

                  <p className="text-slate-600 text-sm mb-6 leading-relaxed max-w-4xl">
                    This matrix only shows the questions you actually encountered on your route through the map.
                  </p>

                  <div className="overflow-x-auto border-2 border-slate-900 rounded-xl">
                    <table className="w-full text-left border-collapse min-w-[700px]">
                      <thead>
                        <tr className="bg-slate-900 text-white font-mono text-[11px] uppercase tracking-wider">
                          <th className="p-3 border-r border-slate-800">Map Node / Scenario</th>
                          <th className="p-3 border-r border-slate-800 text-pink-400">The Signal Keeper (Care)</th>
                          <th className="p-3 border-r border-slate-800 text-blue-400">The Fairness Firewall (Justice)</th>
                          <th className="p-3 border-r border-slate-800 text-teal-400">The Glitch Finder (Critique)</th>
                          <th className="p-3 text-amber-400">The Lanyard Guardian (Profession)</th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-slate-200 text-xs">
                        {answeredRouteQuestions.map(q => {
                          const userSelectedOption = answersLetter[q.id];
                          const orderedFrameworks: Framework[] = ['Care', 'Justice', 'Critique', 'Profession'];

                          return (
                            <tr key={`matrix-row-${q.id}`} className="hover:bg-slate-50/50">
                              <td className="p-3 font-mono font-extrabold text-slate-800 bg-slate-50 border-r border-slate-200 max-w-[150px] align-top">
                                <span className="block text-pink-600">Node {q.nodeId}</span>
                                {q.shortTitle}
                              </td>

                              {orderedFrameworks.map((framework, colIdx) => {
                                const opt = q.options.find(option => option.type === framework);
                                const fwColor = RESULTS_STYLES[framework].color;
                                const isUserChoice = opt ? userSelectedOption === opt.letter : false;

                                return (
                                  <td
                                    key={`matrix-cell-${q.id}-${framework}`}
                                    className={`p-3 border-slate-200 align-top transition-all ${
                                      colIdx < orderedFrameworks.length - 1 ? 'border-r' : ''
                                    } ${
                                      isUserChoice
                                        ? 'bg-slate-100 ring-2 ring-slate-950 ring-inset font-bold text-slate-950'
                                        : 'text-slate-600'
                                    }`}
                                  >
                                    {opt ? (
                                      <>
                                        <div className="flex items-center gap-1 mb-1">
                                          <span
                                            className="font-mono text-[9px] w-4 h-4 rounded flex items-center justify-center text-white shrink-0 font-extrabold"
                                            style={{ backgroundColor: fwColor }}
                                          >
                                            {opt.letter}
                                          </span>

                                          {isUserChoice && (
                                            <span className="font-mono text-[8px] bg-slate-900 text-white px-1 py-0.2 rounded font-black">
                                              YOUR PATH
                                            </span>
                                          )}
                                        </div>

                                        <p className="leading-relaxed text-[11px]">{opt.text}</p>
                                      </>
                                    ) : (
                                      <span className="text-slate-300 italic">—</span>
                                    )}
                                  </td>
                                );
                              })}
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  <div className="mt-4 bg-indigo-50 rounded-xl p-3 border border-indigo-200 font-mono text-[11px] text-indigo-900 flex items-center gap-2">
                    <CheckCircle2 size={14} className="shrink-0 text-indigo-600" />
                    <span>The highlighted cells show the exact options you selected along your route.</span>
                  </div>
                </motion.div>
              )}

              <div id="final-conclusion" className="bg-amber-50 border-4 border-slate-900 rounded-3xl p-6 md:p-8 shadow-[6px_6px_0px_0px_rgba(234,179,8,1)] relative">
                <div className="absolute right-4 -top-6 bg-yellow-400 text-slate-900 text-xs font-mono font-black border-2 border-slate-900 rounded px-3 py-1.5 uppercase shadow-sm rotate-[4deg]">
                  THE DEEP LESSON 🎓
                </div>

                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="bg-slate-900 border-2 border-slate-900 text-white p-3 rounded-2xl flex items-center justify-center shrink-0">
                    <Compass size={36} className="text-yellow-400 rotate-[-12deg]" />
                  </div>

                  <div>
                    <h3 className="font-mono font-black text-xl text-slate-900 uppercase mb-2">
                      No Style is Perfect!
                    </h3>
                    <p className="text-slate-800 text-[14px] md:text-base leading-relaxed">
                      "Remember, no style is 'perfect' and the goal is to see how our ethical starting points shape what we protect, what we risk, and what we overlook as we try to contain the Social Media Monster."
                    </p>
                    <p className="text-slate-500 font-mono text-[11px] mt-3">
                      By understanding our starting ethical frames, school communities can build safer digital balances that value relationships, uphold rules, address bias, and fulfill professional duties.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer id="app-footer" className="relative z-10 border-t-4 border-slate-900 bg-white py-5 px-6 mt-12 text-center text-xs font-mono text-slate-600 flex flex-col md:flex-row items-center justify-between gap-3">
        <p>
          Designed via <strong className="text-slate-900">Google AI Studio</strong> — The Social Media Monster Quiz.
        </p>
        <p className="text-slate-500">
          Mathur & Corley’s Ethical Framework • Zine Version 2.5.0
        </p>
      </footer>
    </div>
  );
}
