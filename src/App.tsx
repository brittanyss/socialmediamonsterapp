import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { QUESTIONS, RESULTS_STYLES } from "./questions";
import { PathwayMap } from "./components/PathwayMap";
import { Framework, AnswerLetter, Question } from "./types";

const monsterLogo = "/src/assets/images/monster_logo_1782169101115.jpg";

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
} from "lucide-react";

const MUTATION_IMAGES = ["/src/assets/images/mutated.png"];

const MUTATION_MUTATIONS: Record<Framework, string> = {
  Care: "/src/assets/images/mutation-care.png",
  Justice: "/src/assets/images/mutation-justice.png",
  Critique: "/src/assets/images/mutation-critique.png",
  Profession: "/src/assets/images/mutation-profession.png",
};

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

const pickChild = (letter?: AnswerLetter) => (letter === "B" ? 1 : 0);

function SurveyGroup({
  title,
  options,
  disabled = false,
  responses,
  setResponses,
}: {
  title: string;
  options: { label: string; hasTextInput?: boolean }[];
  disabled?: boolean;
  responses: Record<string, boolean | string>;
  setResponses: React.Dispatch<
    React.SetStateAction<Record<string, boolean | string>>
  >;
}) {
  return (
    <div className="mb-6">
      <h3 className="mb-3 font-mono font-black text-lg text-slate-900 uppercase">
        {title}
      </h3>

      <div className="space-y-2">
        {options.map((option) => {
          const checkboxKey = `${title}-${option.label}-checked`;
          const inputKey = `${title}-${option.label}-text`;

          return (
            <label
              key={option.label}
              className={`flex items-start gap-3 rounded-xl border-2 px-4 py-3 text-sm font-medium ${
                disabled
                  ? "border-slate-200 bg-slate-200 text-slate-500 opacity-70"
                  : "border-slate-200 bg-slate-50 text-slate-800"
              }`}
            >
              <input
                type="checkbox"
                disabled={disabled}
                checked={Boolean(responses[checkboxKey])}
                onChange={(e) =>
                  setResponses((prev) => ({
                    ...prev,
                    [checkboxKey]: e.target.checked,
                  }))
                }
                className="mt-0.5 h-4 w-4 shrink-0"
              />

              <div className="flex-1">
                <span>{option.label}</span>

                {option.hasTextInput && (
                  <input
                    type="text"
                    disabled={disabled}
                    value={String(responses[inputKey] ?? "")}
                    onChange={(e) =>
                      setResponses((prev) => ({
                        ...prev,
                        [inputKey]: e.target.value,
                      }))
                    }
                    className="mt-2 w-full rounded-lg border-2 border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none disabled:bg-slate-100 disabled:text-slate-500"
                    placeholder="Type here..."
                  />
                )}
              </div>
            </label>
          );
        })}
      </div>
    </div>
  );
}

export default function App() {
  // Game States: 'welcome' | 'quiz' | 'results'
  const [gameState, setGameState] = useState<
    "welcome" | "quiz" | "tieBreaker" | "results" | "banishPlan"
  >("welcome");
  const [showMutationPopup, setShowMutationPopup] = useState(false);
  const [mutationImage, setMutationImage] = useState<string | null>(null);
  const [mutationStyle, setMutationStyle] = useState<Framework | null>(null);
  const [hasRevealedMutation, setHasRevealedMutation] = useState(false);
  const [isMutationLocked, setIsMutationLocked] = useState(false);
  const [surveyResponses, setSurveyResponses] = useState<
    Record<string, boolean | string>
  >({});
  const [realityCheck, setRealityCheck] = useState("");
  const [mutationReflection, setMutationReflection] = useState("");

  // The map node is now the source of truth for which question is shown.
  const [currentNodeIndex, setCurrentNodeIndex] = useState<number>(0);

  // Track selected framework for each question ID.
  const [answers, setAnswers] = useState<Record<number, Framework>>({});

  // Track selected answer letter for each question ID.
  const [answersLetter, setAnswersLetter] = useState<
    Record<number, AnswerLetter>
  >({});

  const [showFullMatrix, setShowFullMatrix] = useState<boolean>(false);
  const [showResultReveal, setShowResultReveal] = useState<boolean>(false);
  const [revealedStyle, setRevealedStyle] = useState<Framework | null>(null);
  const [tieBreakerQuestion, setTieBreakerQuestion] = useState<Question | null>(null);
  const [tieBreakerAnswer, setTieBreakerAnswer] = useState<Framework | null>(null);

  const questionByNode = useMemo(() => {
    return new Map<number, Question>(QUESTIONS.map((q) => [q.nodeId, q]));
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
      .map((nodeId) => questionByNode.get(nodeId))
      .filter((q): q is Question => Boolean(q))
      .filter((q) => answersLetter[q.id] !== undefined);
  }, [route, questionByNode, answersLetter]);

  const answeredCount = answeredRouteQuestions.length;
  const totalPathQuestions = 5;

  const isQuizCompleted = useMemo(() => {
    return answeredCount >= totalPathQuestions;
  }, [answeredCount]);

  const handleSelectOption = (
    questionId: number,
    letter: AnswerLetter,
    framework: Framework,
  ) => {
    setAnswers((prev) => ({ ...prev, [questionId]: framework }));
    setAnswersLetter((prev) => ({ ...prev, [questionId]: letter }));
  };

  const handleNext = () => {
    const selectedAnswerLetter = answersLetter[currentQuestion.id];
    if (!selectedAnswerLetter) return;

    const choices = CHILD_MAP.get(currentNodeIndex);

    if (!choices || answeredCount >= totalPathQuestions) {
      const tempCounts: Record<Framework, number> = {
        Care: 0,
        Justice: 0,
        Critique: 0,
        Profession: 0,
      };

      answeredRouteQuestions.forEach((q) => {
        const selectedFramework = answers[q.id];
        if (!selectedFramework) return;

        const [frameworkA, frameworkB] = q.frameworkPair;

        if (selectedFramework === frameworkA) {
          tempCounts[frameworkA] += 1;
          tempCounts[frameworkB] -= 1;
        } else if (selectedFramework === frameworkB) {
          tempCounts[frameworkB] += 1;
          tempCounts[frameworkA] -= 1;
        }
      });

      const tiedStyles = getUntiedStylesFromCounts(tempCounts);

      if (tiedStyles.length > 1) {
        const newTieBreaker = buildTieBreakerQuestion(tiedStyles);
        if (newTieBreaker) {
          setTieBreakerQuestion(newTieBreaker);
          setTieBreakerAnswer(null);
          setGameState("tieBreaker");
          return;
        }
      }

      setGameState("results");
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

    if (gameState === "results") {
      setGameState("quiz");
    }
  };

  const buildTieBreakerQuestion = (tiedStyles: Framework[]): Question | null => {
    if (tiedStyles.length < 2) return null;

    const [styleA, styleB] = tiedStyles;

    return {
      id: 9999,
      nodeId: 9999,
      title: "Tie-Breaker Round",
      shortTitle: "Tie-Breaker",
      scenario:
        "Your answers point strongly toward two ethical lenses. Choose the response that feels most like your ethical instinct.",
      frameworkPair: [styleA, styleB],
      options: [
        {
          letter: "A",
          type: styleA,
          text: `I would lean toward the ${RESULTS_STYLES[styleA].name} (${styleA}) lens first.`,
        },
        {
          letter: "B",
          type: styleB,
          text: `I would lean toward the ${RESULTS_STYLES[styleB].name} (${styleB}) lens first.`,
        },
      ],
    };
  };

  const getUntiedStylesFromCounts = (counts: Record<Framework, number>) => {
    const maxVal = Math.max(...Object.values(counts));
    return (Object.keys(counts) as Framework[]).filter(
      (style) => counts[style] === maxVal,
    );
  };


  const scoreBreakdown = useMemo(() => {
    const counts: Record<Framework, number> = {
      Care: 0,
      Justice: 0,
      Critique: 0,
      Profession: 0,
    };

    answeredRouteQuestions.forEach((q) => {
      const selectedFramework = answers[q.id];
      if (!selectedFramework) return;

      const [frameworkA, frameworkB] = q.frameworkPair;

      // Comparison scoring:
      // chosen framework gets +1, the other framework in the pair gets -1.
      if (selectedFramework === frameworkA) {
        counts[frameworkA] += 1;
        counts[frameworkB] -= 1;
      } else if (selectedFramework === frameworkB) {
        counts[frameworkB] += 1;
        counts[frameworkA] -= 1;
      }
    });

    // Tie-breaker counts as one extra equal-weight comparison only when needed.
    if (tieBreakerQuestion && tieBreakerAnswer) {
      const [frameworkA, frameworkB] = tieBreakerQuestion.frameworkPair;

      if (tieBreakerAnswer === frameworkA) {
        counts[frameworkA] += 1;
        counts[frameworkB] -= 1;
      } else if (tieBreakerAnswer === frameworkB) {
        counts[frameworkB] += 1;
        counts[frameworkA] -= 1;
      }
    }

    const frameworks = Object.keys(counts) as Framework[];
    const values = Object.values(counts);
    const minVal = Math.min(...values);
    const maxVal = Math.max(...values);
    const range = Math.max(maxVal - minVal, 1);

    // Normalize bars to 0–100 so negative scores still display cleanly.
    const percentages: Record<Framework, number> = {
      Care: Math.round(((counts.Care - minVal) / range) * 100),
      Justice: Math.round(((counts.Justice - minVal) / range) * 100),
      Critique: Math.round(((counts.Critique - minVal) / range) * 100),
      Profession: Math.round(((counts.Profession - minVal) / range) * 100),
    };

    const tiedStyles = frameworks.filter((style) => counts[style] === maxVal);
    const dominantStyles: Framework[] = [tiedStyles[0] ?? "Care"];

    return {
      counts,
      percentages,
      dominantStyles,
      maxVal,
      tiedStyles,
      hasTie: tiedStyles.length > 1,
    };
  }, [answers, answeredRouteQuestions, tieBreakerQuestion, tieBreakerAnswer]);


  const primaryResultStyle = useMemo<Framework>(() => {
    return scoreBreakdown.dominantStyles[0] ?? "Care";
  }, [scoreBreakdown]);

  const getCheckedResponsesBySection = () => {
    const grouped: Record<string, string[]> = {};

    Object.entries(surveyResponses).forEach(([key, value]) => {
      if (!key.endsWith("-checked") || value !== true) return;

      const cleanKey = key.replace("-checked", "");
      const splitPoint = cleanKey.lastIndexOf("-");
      const title = cleanKey.slice(0, splitPoint);
      const label = cleanKey.slice(splitPoint + 1);

      const textKey = `${title}-${label}-text`;
      const extraText = String(surveyResponses[textKey] ?? "").trim();

      if (!grouped[title]) grouped[title] = [];

      grouped[title].push(extraText ? `${label} ${extraText}` : label);
    });

    return grouped;
  };
  const handleDownloadBlueprint = async () => {
    const groupedResponses = getCheckedResponsesBySection();

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    if (!ctx) {
      alert("Could not create blueprint image.");
      return;
    }

    const canvasWidth = 1200;
    const canvasHeight = 2400;
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;

    const left = 70;
    const maxTextWidth = canvasWidth - left * 2;
    let y = 80;

    const drawWrappedText = (
      text: string,
      x: number,
      startY: number,
      maxWidth: number,
      lineHeight: number,
    ) => {
      const words = text.split(/\s+/).filter(Boolean);
      let line = "";
      let currentY = startY;

      words.forEach((word) => {
        const testLine = line ? `${line} ${word}` : word;
        if (ctx.measureText(testLine).width > maxWidth && line) {
          ctx.fillText(line, x, currentY);
          line = word;
          currentY += lineHeight;
        } else {
          line = testLine;
        }
      });

      if (line) ctx.fillText(line, x, currentY);
      return currentY + lineHeight;
    };



    const drawSectionHeader = (title: string) => {
      ctx.fillStyle = "#f472b6";
      ctx.fillRect(left, y, canvasWidth - left * 2, 46);

      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 3;
      ctx.strokeRect(left, y, canvasWidth - left * 2, 46);

      ctx.fillStyle = "#0f172a";
      ctx.font = "bold 24px Arial";
      ctx.fillText(title, left + 16, y + 31);
      y += 76;
    };

    const loadImage = (src: string) => {
      return new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
      });
    };

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 48px Arial";
    ctx.fillText("My Ban-ish Blueprint", left, y);
    y += 58;

    ctx.font = "bold 27px Arial";
    ctx.fillText(
      `My Banishing Style: ${RESULTS_STYLES[primaryResultStyle].name} (${primaryResultStyle})`,
      left,
      y,
    );
    y += 68;

    Object.entries(groupedResponses).forEach(([section, items]) => {
      if (y > canvasHeight - 260) return;

      drawSectionHeader(section);

      ctx.font = "22px Arial";
      ctx.fillStyle = "#0f172a";

      items.forEach((item) => {
        if (y > canvasHeight - 220) return;
        y = drawWrappedText(`☑ ${item}`, left + 30, y, maxTextWidth - 30, 32);
        y += 10;
      });

      y += 24;
    });

    if (realityCheck.trim()) {
      drawSectionHeader("Reality Check");
      ctx.font = "22px Arial";
      ctx.fillStyle = "#0f172a";
      y = drawWrappedText(
        realityCheck.trim(),
        left + 30,
        y,
        maxTextWidth - 30,
        32,
      );
      y += 34;
    }

    if (isMutationLocked && mutationStyle) {
      drawSectionHeader("Monster Mutation");

      ctx.font = "bold 24px Arial";
      ctx.fillStyle = "#0f172a";
      y = drawWrappedText(
        `New Banishing Style: ${RESULTS_STYLES[mutationStyle].name} (${mutationStyle})`,
        left + 30,
        y,
        maxTextWidth - 30,
        34,
      );
      y += 18;

      if (mutationImage) {
        try {
          const img = await loadImage(mutationImage);
          const imageMaxWidth = 520;
          const imageMaxHeight = 360;
          const scale = Math.min(
            imageMaxWidth / img.width,
            imageMaxHeight / img.height,
            1,
          );
          const drawWidth = img.width * scale;
          const drawHeight = img.height * scale;
          const imageX = left + 30;

          ctx.fillStyle = "#ffffff";
          ctx.fillRect(imageX - 10, y - 10, drawWidth + 20, drawHeight + 20);
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = 3;
          ctx.strokeRect(imageX - 10, y - 10, drawWidth + 20, drawHeight + 20);
          ctx.drawImage(img, imageX, y, drawWidth, drawHeight);
          y += drawHeight + 42;
        } catch (error) {
          ctx.font = "22px Arial";
          ctx.fillStyle = "#0f172a";
          y = drawWrappedText(
            "Monster mutation image could not be loaded.",
            left + 30,
            y,
            maxTextWidth - 30,
            32,
          );
          y += 22;
        }
      }

      if (mutationReflection.trim()) {
        ctx.font = "bold 22px Arial";
        ctx.fillStyle = "#0f172a";
        y = drawWrappedText(
          "Considering the monster mutation, what would you change in your Ban-ish Blueprint? Why?",
          left + 30,
          y,
          maxTextWidth - 30,
          32,
        );
        y += 12;

        ctx.font = "22px Arial";
        y = drawWrappedText(
          mutationReflection.trim(),
          left + 30,
          y,
          maxTextWidth - 30,
          32,
        );
      }
    }

    const outputCanvas = document.createElement("canvas");
    const outputCtx = outputCanvas.getContext("2d");
    const finalHeight = Math.min(Math.max(y + 80, 900), canvasHeight);

    outputCanvas.width = canvasWidth;
    outputCanvas.height = finalHeight;

    if (!outputCtx) {
      alert("Could not finish blueprint image.");
      return;
    }

    outputCtx.drawImage(
      canvas,
      0,
      0,
      canvasWidth,
      finalHeight,
      0,
      0,
      canvasWidth,
      finalHeight,
    );

    const link = document.createElement("a");
    link.download = "my-banish-blueprint.png";
    link.href = outputCanvas.toDataURL("image/png");
    link.click();
  };


  const handleDownloadResults = async () => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    if (!ctx) {
      alert("Could not create results image.");
      return;
    }

    canvas.width = 1200;
    canvas.height = 900;

    const left = 70;
    let y = 80;

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 52px Arial";
    ctx.fillText("My Social Media Monster Results", left, y);
    y += 70;

    const styleData = RESULTS_STYLES[primaryResultStyle];

    ctx.fillStyle = styleData.color;
    ctx.font = "bold 42px Arial";
    ctx.fillText(`${styleData.name} (${primaryResultStyle})`, left, y);
    y += 55;

    ctx.fillStyle = "#0f172a";
    ctx.font = "24px Arial";
    ctx.fillText(styleData.tagline, left, y);
    y += 70;

    ctx.font = "bold 28px Arial";
    ctx.fillText("Score Breakdown", left, y);
    y += 45;

    (Object.keys(RESULTS_STYLES) as Framework[]).forEach((styleId) => {
      const info = RESULTS_STYLES[styleId];
      const score = scoreBreakdown.counts[styleId];

      ctx.fillStyle = "#0f172a";
      ctx.font = "bold 24px Arial";
      ctx.fillText(`${info.name}: ${score} pts`, left, y);

      const barX = left + 360;
      const barY = y - 24;
      const axisX = barX + 250;

      ctx.fillStyle = "#e2e8f0";
      ctx.fillRect(barX, barY, 500, 28);

      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 3;
      ctx.strokeRect(barX, barY, 500, 28);

      ctx.fillStyle = "#0f172a";
      ctx.fillRect(axisX, barY, 3, 28);

      ctx.fillStyle = info.color;
      const width = Math.min(Math.abs(score) * 50, 250);

      if (score >= 0) {
        ctx.fillRect(axisX, barY, width, 28);
      } else {
        ctx.fillRect(axisX - width, barY, width, 28);
      }

      y += 65;
    });

    y += 25;

    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 28px Arial";
    ctx.fillText("Ethical Blueprint", left, y);
    y += 42;

    ctx.font = "22px Arial";

    const wrapText = (
      text: string,
      x: number,
      startY: number,
      maxWidth: number,
    ) => {
      const words = text.split(" ");
      let line = "";
      let currentY = startY;

      words.forEach((word) => {
        const testLine = line + word + " ";
        if (ctx.measureText(testLine).width > maxWidth && line) {
          ctx.fillText(line, x, currentY);
          line = word + " ";
          currentY += 32;
        } else {
          line = testLine;
        }
      });

      ctx.fillText(line, x, currentY);
      return currentY + 40;
    };

    y = wrapText(styleData.description, left, y, canvas.width - left * 2);

    const link = document.createElement("a");
    link.download = "my-social-media-monster-results.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const handleRevealResults = () => {
    setRevealedStyle(primaryResultStyle);
    setShowResultReveal(true);
  };

  const handleOpenResultsMetrics = () => {
    setShowResultReveal(false);

    if (scoreBreakdown.hasTie && !tieBreakerAnswer) {
      const newTieBreaker = buildTieBreakerQuestion(scoreBreakdown.tiedStyles);
      if (newTieBreaker) {
        setTieBreakerQuestion(newTieBreaker);
        setTieBreakerAnswer(null);
        setGameState("tieBreaker");
        return;
      }
    }

    setGameState("results");
  };

  const handleRestart = () => {
    setAnswers({});
    setAnswersLetter({});
    setCurrentNodeIndex(0);
    setGameState("welcome");
    setShowFullMatrix(false);
    setShowResultReveal(false);
    setRevealedStyle(null);
    setTieBreakerQuestion(null);
    setTieBreakerAnswer(null);

    setShowMutationPopup(false);
    setMutationImage(null);
    setMutationStyle(null);
    setHasRevealedMutation(false);
    setIsMutationLocked(false);
    setSurveyResponses({});
    setRealityCheck("");
    setMutationReflection("");
  };

  const getStyleIcon = (framework: Framework, size = 18) => {
    switch (framework) {
      case "Care":
        return <Heart size={size} className="text-pink-500 fill-pink-100" />;
      case "Justice":
        return <Shield size={size} className="text-blue-500 fill-blue-100" />;
      case "Critique":
        return <Search size={size} className="text-teal-600" />;
      case "Profession":
        return <Award size={size} className="text-amber-500 fill-amber-100" />;
    }
  };

  const selectedAnswerLetter = answersLetter[currentQuestion.id];
  const currentRoutePosition = Math.max(route.indexOf(currentNodeIndex), 0) + 1;

  return (
    <div
      id="root-container"
      className={`min-h-screen text-slate-900 font-sans selection:bg-pink-300 antialiased flex flex-col justify-between ${
        gameState === "welcome" ? "bg-white" : "bg-[#27D6F5]"
      }`}
    >
      <header
        id="main-header"
        className="relative z-10 bg-white border-b-4 border-slate-900 px-6 py-4 flex items-center justify-between shadow-sm"
      >
        <div className="flex items-center gap-3">
          <div>
            <h1 className="font-mono font-black text-lg md:text-xl text-slate-900 tracking-tight flex items-center gap-2">
              The Social Media Monster Quiz
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {gameState !== "welcome" && (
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

      <main
        id="main-stage"
        className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-4 py-6 md:py-10 flex flex-col justify-center"
      >
        <AnimatePresence mode="wait">
          {gameState === "welcome" && (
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
                  <img
                    src={monsterLogo}
                    alt="Social Media Monster Illustration"
                    className="w-full h-auto object-cover rounded-2xl border-4 border-slate-900 bg-white"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
                <div className="space-y-2">
                  <h2 className="font-mono font-black text-4xl md:text-5xl text-slate-900 tracking-tight leading-none uppercase">
                    The Social Media Monster:{" "}
                    <br className="hidden md:inline" />
                    <span className="text-pink-500 block underline decoration-yellow-400 decoration-wavy py-1">
                      What’s Your Banishing Style?
                    </span>
                  </h2>
                </div>

                <p className="text-slate-700 text-base md:text-lg leading-relaxed max-w-xl">
                  The{" "}
                  <strong className="text-slate-900">
                    Social Media Monster
                  </strong>{" "}
                  is feeding on notification loops, hallway gossip, and school
                  doom-scrolling. It's time to build a ban-ish blueprint! Your task:
                  Navigate a chaotic school day and discover which{" "}
                  <strong>ethical framework</strong> guides your decision-making
                  by taking this quiz.
                </p>

                <div className="pt-2">
                  <motion.button
                    id="start-quiz-button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setGameState("quiz")}
                    className="w-full sm:w-auto bg-slate-900 border-4 border-slate-900 text-white hover:bg-slate-800 font-mono font-black text-lg py-4 px-8 rounded-2xl shadow-[6px_6px_0px_0px_rgba(236,72,153,1)] transition-all cursor-pointer flex items-center justify-center gap-3"
                  >
                    Take the Quiz!{" "}
                    <ArrowRight size={22} className="text-yellow-300" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}

          {gameState === "quiz" && (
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
                  resultStyleData={
                    revealedStyle ? RESULTS_STYLES[revealedStyle] : null
                  }
                  onOpenResultsMetrics={handleOpenResultsMetrics}
                />
              </div>

              <div className="lg:col-span-7 xl:col-span-8 flex flex-col space-y-6">
                <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 md:p-8 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
                  <h2 className="font-mono font-black text-2xl md:text-3xl text-slate-800 mb-6 flex items-start gap-2.5">
                    {currentQuestion.title}
                  </h2>

                  <div className="bg-indigo-50 border-2 border-slate-900 rounded-2xl p-4 md:p-6 mb-8 relative">
                    <span className="absolute -top-3 left-4 bg-yellow-300 border-2 border-slate-900 text-slate-900 font-mono text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase shadow-sm">
                      the scenario
                    </span>
                    <p className="text-slate-800 text-base md:text-lg leading-relaxed pt-2">
                      {currentQuestion.scenario}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-1 gap-3.5">
                      {currentQuestion.options.map((option) => {
                        const isSelected =
                          selectedAnswerLetter === option.letter;

                        let cardColor =
                          "bg-white hover:bg-neutral-50 border-slate-900 hover:scale-[1.005]";
                        let activeBadge =
                          "bg-slate-100 text-slate-800 border-slate-900";

                        if (isSelected) {
                          cardColor =
                            "bg-pink-50 border-pink-600 ring-2 ring-pink-600 shadow-[2px_2px_0px_0px_rgba(79,70,229,1)]";
                          activeBadge =
                            "bg-pink-600 text-white border-pink-600";
                        }

                        return (
                          <motion.button
                            id={`option-btn-${currentQuestion.id}-${option.letter}`}
                            key={`option-${option.letter}`}
                            onClick={() =>
                              handleSelectOption(
                                currentQuestion.id,
                                option.letter,
                                option.type,
                              )
                            }
                            className={`w-full text-left p-4 rounded-xl border-2 flex items-start gap-4 transition-all duration-200 cursor-pointer ${cardColor}`}
                            whileTap={{ scale: 0.99 }}
                          >
                            <span
                              className={`w-8 h-8 rounded-lg border-2 font-mono font-black text-sm flex items-center justify-center shrink-0 ${activeBadge}`}
                            >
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
                          ? "border-slate-200 text-slate-300 cursor-not-allowed bg-slate-50"
                          : "border-slate-900 hover:bg-slate-50 text-slate-900 cursor-pointer"
                      }`}
                    >
                      <ArrowLeft size={14} /> Back
                    </button>

                    <div className="flex gap-1.5">
                      {Array.from({ length: totalPathQuestions }).map(
                        (_, i) => (
                          <div
                            key={`indicator-pill-${i}`}
                            className={`h-2.5 rounded-full transition-all duration-300 ${
                              i === currentRoutePosition - 1
                                ? "w-6 bg-pink-500 border border-slate-900"
                                : i < answeredCount
                                  ? "w-2.5 bg-slate-800"
                                  : "w-2.5 bg-slate-200"
                            }`}
                          />
                        ),
                      )}
                    </div>

                    <button
                      id="next-btn"
                      onClick={handleNext}
                      disabled={!selectedAnswerLetter}
                      className={`font-mono text-xs font-bold py-2.5 px-5 rounded-lg flex items-center gap-1.5 transition-all border-2 ${
                        !selectedAnswerLetter
                          ? "border-slate-200 text-slate-300 cursor-not-allowed bg-slate-50"
                          : "border-slate-900 bg-slate-900 text-white hover:bg-slate-800 cursor-pointer"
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

          {gameState === "tieBreaker" && tieBreakerQuestion && (
            <motion.div
              key="tie-breaker-screen"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="max-w-4xl mx-auto w-full"
            >
              <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 md:p-8 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
                <div className="mb-6 rounded-2xl border-2 border-slate-900 bg-yellow-300 p-4">
                  <h2 className="font-mono font-black text-2xl md:text-3xl text-slate-900 uppercase">
                    {tieBreakerQuestion.title}
                  </h2>
                </div>

                <div className="bg-indigo-50 border-2 border-slate-900 rounded-2xl p-4 md:p-6 mb-8 relative">
                  <p className="text-slate-800 text-base md:text-lg leading-relaxed pt-2">
                    {tieBreakerQuestion.scenario}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3.5">
                  {tieBreakerQuestion.options.map((option) => {
                    const isSelected = tieBreakerAnswer === option.type;

                    return (
                      <motion.button
                        key={`tie-breaker-${option.letter}`}
                        onClick={() => setTieBreakerAnswer(option.type)}
                        className={`w-full text-left p-4 rounded-xl border-2 flex items-start gap-4 transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? "bg-pink-50 border-pink-600 ring-2 ring-pink-600 shadow-[2px_2px_0px_0px_rgba(79,70,229,1)]"
                            : "bg-white hover:bg-neutral-50 border-slate-900 hover:scale-[1.005]"
                        }`}
                        whileTap={{ scale: 0.99 }}
                      >
                        <span
                          className={`w-8 h-8 rounded-lg border-2 font-mono font-black text-sm flex items-center justify-center shrink-0 ${
                            isSelected
                              ? "bg-pink-600 text-white border-pink-600"
                              : "bg-slate-100 text-slate-800 border-slate-900"
                          }`}
                        >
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

                <div className="flex items-center justify-between mt-8 pt-5 border-t-2 border-slate-100">
                  <button
                    onClick={() => {
                      setTieBreakerQuestion(null);
                      setTieBreakerAnswer(null);
                      setGameState("quiz");
                    }}
                    className="font-mono text-xs font-bold py-2.5 px-4 rounded-lg flex items-center gap-1.5 transition-all border-2 border-slate-900 hover:bg-slate-50 text-slate-900 cursor-pointer"
                  >
                    <ArrowLeft size={14} /> Back
                  </button>

                  <button
                    onClick={() => {
                      if (!tieBreakerAnswer) return;
                      setGameState("results");
                    }}
                    disabled={!tieBreakerAnswer}
                    className={`font-mono text-xs font-bold py-2.5 px-5 rounded-lg flex items-center gap-1.5 transition-all border-2 ${
                      !tieBreakerAnswer
                        ? "border-slate-200 text-slate-300 cursor-not-allowed bg-slate-50"
                        : "border-slate-900 bg-slate-900 text-white hover:bg-slate-800 cursor-pointer"
                    }`}
                  >
                    <span className="flex items-center gap-1 text-yellow-300">
                      See Results <CheckCircle2 size={14} />
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {gameState === "results" && (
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

                <h2 className="font-mono font-black text-3xl md:text-5xl uppercase tracking-tight text-white mb-2">
                  What's Your Banishing Style?
                </h2>
                <p className="text-slate-300 font-mono text-med max-w-md mx-auto">
                  The results are in! Based on your corridor decisions, your
                  primary ethical banishing archetype is...
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                <div className="lg:col-span-8 flex flex-col justify-between">
                  {scoreBreakdown.dominantStyles.map((styleId) => {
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
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-6"></div>

                          <div className="mb-6 flex items-center gap-4 border-b-4 border-dashed border-slate-100 pb-5">
                            <div
                              className="border-4 border-slate-900 p-4 rounded-2xl shadow-sm rotate-[-3deg]"
                              style={{
                                backgroundColor: styleData.color + "1A",
                                borderColor: styleData.color,
                              }}
                            >
                              {getStyleIcon(styleId, 36)}
                            </div>
                            <div>
                              <h3 className="font-mono font-black text-3xl md:text-4xl text-slate-900 uppercase tracking-tight">
                                {styleData.name} ({styleId})
                              </h3>
                              <p
                                className="font-mono text-xs font-bold text-slate-500 uppercase mt-0.5"
                                style={{ color: styleData.color }}
                              >
                                {styleData.tagline}
                              </p>
                            </div>
                          </div>

                          <div className="bg-neutral-50 border-2 border-slate-900 rounded-2xl p-4 md:p-6 mb-6">
                            <h4 className="font-mono text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-2">
                              Your Ethical Blueprint:
                            </h4>
                            <p className="text-slate-800 text-base md:text-[17px] leading-relaxed font-medium">
                              {styleData.description}
                            </p>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 text-sm">
                            <div className="bg-green-50 border-2 border-green-800 rounded-xl p-4 text-green-950">
                              <span className="font-mono text-xs font-black text-green-800 uppercase block mb-1">
                                Core Strengths
                              </span>
                              <p className="font-medium leading-relaxed">
                                {styleData.strength}
                              </p>
                            </div>

                            <div className="bg-amber-50 border-2 border-amber-800 rounded-xl p-4 text-amber-950">
                              <span className="font-mono text-xs font-black text-amber-800 uppercase block mb-1">
                                Underlooked Risks
                              </span>
                              <p className="font-medium leading-relaxed">
                                {styleData.risk}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="lg:col-span-4 flex flex-col justify-between">
                  <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] h-full flex flex-col justify-between">
                    <div>
                      <div className="border-b-2 border-dashed border-slate-100 pb-3 mb-5"></div>

                      <div className="space-y-5">
                        {(Object.keys(RESULTS_STYLES) as Framework[]).map(
                          (styleId) => {
                            const styleInfo = RESULTS_STYLES[styleId];
                            const score = scoreBreakdown.counts[styleId];
                            const pct = scoreBreakdown.percentages[styleId];
                            const isDominant =
                              scoreBreakdown.dominantStyles.includes(styleId);

                            return (
                              <div
                                key={`score-bar-${styleId}`}
                                className="space-y-1.5"
                              >
                                <div className="flex items-center justify-between font-mono text-med font-bold text-slate-700">
                                  <span className="flex items-center gap-1.5">
                                    {getStyleIcon(styleId, 14)}
                                    <span
                                      className={
                                        isDominant
                                          ? "text-slate-950 font-black"
                                          : ""
                                      }
                                    >
                                      {styleInfo.name}
                                    </span>
                                  </span>
                                  <span>{score} pts</span>
                                </div>

                                <div className="relative w-full h-6 border-2 border-slate-900 bg-slate-100 rounded-md overflow-hidden shadow-sm">
                                  <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-slate-900 z-10" />

                                  <motion.div
                                    initial={{ width: 0 }}
                                    animate={{
                                      width: `${Math.abs(score) * 10}%`,
                                    }}
                                    transition={{
                                      duration: 0.8,
                                      ease: "easeOut",
                                    }}
                                    className="absolute top-0 h-full"
                                    style={{
                                      backgroundColor: styleInfo.color,
                                      left: score >= 0 ? "50%" : undefined,
                                      right: score < 0 ? "50%" : undefined,
                                    }}
                                  />
                                </div>
                              </div>
                            );
                          },
                        )}
                      </div>
                    </div>

                    <div className="pt-6 border-t border-slate-100 flex flex-col gap-2">
                      <button
  id="download-results-btn"
  onClick={handleDownloadResults}
  className="w-full bg-yellow-300 hover:bg-yellow-200 text-slate-950 font-mono font-bold py-3 px-4 rounded-xl border-2 border-slate-900 cursor-pointer flex items-center justify-center gap-2 shadow-sm transition-all"
>
  <FileText size={16} /> Download Results PNG
</button>
                      <button
                        id="build-banish-plan-btn"
                        onClick={() => setGameState("banishPlan")}
                        className="w-full bg-pink-400 hover:bg-pink-300 text-slate-950 font-mono font-bold py-3 px-4 rounded-xl border-2 border-slate-900 cursor-pointer flex items-center justify-center gap-2 shadow-sm transition-all"
                      >
                        <Flame size={16} /> Build My Ban-ish Blueprint
                      </button>

                      <button
                        id="toggle-matrix-btn"
                        onClick={() => setShowFullMatrix(!showFullMatrix)}
                        className="w-full bg-white hover:bg-slate-50 text-slate-900 font-mono font-bold py-3 px-4 rounded-xl border-2 border-slate-900 cursor-pointer flex items-center justify-center gap-2 shadow-sm transition-all"
                      >
                        <Compass size={16} />{" "}
                        {showFullMatrix
                          ? "Hide Question Matrix"
                          : "View Question Matrix"}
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
                      <h3 className="font-mono font-black text-2xl text-slate-950 uppercase flex items-center gap-2">
                        <FileText size={20} className="text-indigo-600" /> "The
                        Ban-ish Blueprint" Matrix
                      </h3>
                    </div>
                  </div>

                  <div className="overflow-x-auto border-2 border-slate-900 rounded-xl">
                    <table className="w-full text-left border-collapse min-w-[700px]">
                      <thead>
                        <tr className="bg-slate-900 text-white font-mono text-[11px] uppercase tracking-wider">
                          <th className="p-3 border-r border-slate-800">
                            Map Node / Scenario
                          </th>
                          <th className="p-3 border-r border-slate-800 text-purple-400">
                            The Signal Keeper (Care)
                          </th>
                          <th className="p-3 border-r border-slate-800 text-blue-400">
                            The Fairness Firewall (Justice)
                          </th>
                          <th className="p-3 border-r border-slate-800 text-teal-400">
                            The Glitch Finder (Critique)
                          </th>
                          <th className="p-3 text-amber-400">
                            The Lanyard Guardian (Profession)
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-slate-200 text-xs">
                        {answeredRouteQuestions.map((q) => {
                          const userSelectedOption = answersLetter[q.id];
                          const orderedFrameworks: Framework[] = [
                            "Care",
                            "Justice",
                            "Critique",
                            "Profession",
                          ];

                          return (
                            <tr
                              key={`matrix-row-${q.id}`}
                              className="hover:bg-slate-50/50"
                            >
                              <td className="p-3 font-mono font-extrabold text-slate-800 bg-slate-50 border-r border-slate-200 max-w-[150px] align-top">
                                <span className="block text-pink-600">
                                  Node {q.nodeId}
                                </span>
                                {q.shortTitle}
                              </td>

                              {orderedFrameworks.map((framework, colIdx) => {
                                const opt = q.options.find(
                                  (option) => option.type === framework,
                                );
                                const fwColor = RESULTS_STYLES[framework].color;
                                const isUserChoice = opt
                                  ? userSelectedOption === opt.letter
                                  : false;

                                return (
                                  <td
                                    key={`matrix-cell-${q.id}-${framework}`}
                                    className={`p-3 border-slate-200 align-top transition-all ${
                                      colIdx < orderedFrameworks.length - 1
                                        ? "border-r"
                                        : ""
                                    } ${
                                      isUserChoice
                                        ? "bg-slate-100 ring-2 ring-slate-950 ring-inset font-bold text-slate-950"
                                        : "text-slate-600"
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
                                        </div>

                                        <p className="leading-relaxed text-[11px]">
                                          {opt.text}
                                        </p>
                                      </>
                                    ) : (
                                      <span className="text-slate-300 italic">
                                        —
                                      </span>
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
                </motion.div>
              )}
            </motion.div>
          )}

          {gameState === "banishPlan" && (
            <motion.div
              key="banish-plan-screen"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="space-y-6"
            >
              {/* Top thin instructions container */}
              <div className="bg-white border-4 border-slate-900 rounded-3xl px-6 py-4 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
                <h2 className="font-mono font-black text-2xl md:text-3xl text-slate-900 uppercase">
                  My Ban-ish Plan
                </h2>
                <p className="mt-2 text-sm md:text-base text-slate-700 leading-relaxed">
                  Build a practical response plan for the Social Media Monster.
                  Use your quiz result as your starting lens, then choose the
                  priorities, boundaries, exceptions, and response moves that
                  fit your approach.
                </p>
              </div>

              {/* Lower survey container */}
              <div
                id="banish-blueprint-download"
                className="bg-white border-4 border-slate-900 rounded-3xl p-6 md:p-8 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]"
              >
                <div className="mb-8 rounded-2xl border-2 border-slate-900 bg-pink-50 p-4">
                  <p className="text-lg md:text-xl font-black text-slate-900">
                    My Banishing Style:{" "}
                    <span
                      style={{
                        color: RESULTS_STYLES[primaryResultStyle].color,
                      }}
                    >
                      {RESULTS_STYLES[primaryResultStyle].name} (
                      {primaryResultStyle})
                    </span>
                  </p>
                </div>

                <SurveyGroup
                  disabled={isMutationLocked}
                  responses={surveyResponses}
                  setResponses={setSurveyResponses}
                  title="The Social Media Monster feeds most on:"
                  options={[
                    { label: "Distraction from learning" },
                    { label: "Cyberbullying and conflict" },
                    { label: "Student mental health concerns" },
                    { label: "Excessive screen time" },
                    { label: "Academic dishonesty" },
                    { label: "Online safety risks" },
                    { label: "Something else:", hasTextInput: true },
                  ]}
                />

                <SurveyGroup
                  disabled={isMutationLocked}
                  responses={surveyResponses}
                  setResponses={setSurveyResponses}
                  title="My Ban-ish Plan:"
                  options={[
                    {
                      label:
                        "Restrict access to social media during the school day",
                    },
                    { label: "Block social media on school Wi-Fi/devices" },
                    {
                      label: "Teach digital citizenship alongside restrictions",
                    },
                    { label: "Focus on education rather than restrictions" },
                    { label: "Advocate for platform accountability" },
                    { label: "Use a mixed approach" },
                    { label: "Other (explain briefly):", hasTextInput: true },
                  ]}
                />

                <SurveyGroup
                  disabled={isMutationLocked}
                  responses={surveyResponses}
                  setResponses={setSurveyResponses}
                  title="Where It Applies:"
                  options={[
                    { label: "Social media use during class time" },
                    { label: "Social media use during the school day" },
                    { label: "School Wi-Fi and school devices" },
                    {
                      label:
                        "School-related online spaces (group chats, class forums, etc.)",
                    },
                    { label: "Online behaviour that affects school climate" },
                    { label: "Other:", hasTextInput: true },
                  ]}
                />

                <SurveyGroup
                  disabled={isMutationLocked}
                  responses={surveyResponses}
                  setResponses={setSurveyResponses}
                  title="Our exception spell includes:"
                  options={[
                    { label: "Educator-directed learning use" },
                    { label: "Mental health or well-being supports" },
                    { label: "Accessibility or accommodation needs" },
                    { label: "Family communication or safety needs" },
                    {
                      label: "School clubs, leadership, or approved activities",
                    },
                    { label: "Other:", hasTextInput: true },
                  ]}
                />

                <SurveyGroup
                  disabled={isMutationLocked}
                  responses={surveyResponses}
                  setResponses={setSurveyResponses}
                  title="Our response vibe is:"
                  options={[
                    { label: "Reminder and redirect" },
                    { label: "Private conversation" },
                    { label: "Digital citizenship learning opportunity" },
                    { label: "Parent/guardian communication" },
                    { label: "Restorative follow-up" },
                    { label: "Progressive discipline" },
                    { label: "Other:", hasTextInput: true },
                  ]}
                />

                <SurveyGroup
                  disabled={isMutationLocked}
                  responses={surveyResponses}
                  setResponses={setSurveyResponses}
                  title="Who I’m Thinking About Most:"
                  options={[
                    { label: "Students experiencing online harm" },
                    { label: "Students who struggle with distraction" },
                    { label: "Students who need support or accommodations" },
                    { label: "Teachers and classroom learning" },
                    { label: "Families and caregivers" },
                    { label: "The broader school community" },
                    { label: "All students equally" },
                  ]}
                />

                <SurveyGroup
                  disabled={isMutationLocked}
                  responses={surveyResponses}
                  setResponses={setSurveyResponses}
                  title="My plan mostly protects:"
                  options={[
                    { label: "Well-being and belonging" },
                    { label: "Fairness and consistency" },
                    { label: "Equity and inclusion" },
                    { label: "Professional responsibilities" },
                    { label: "A balance of these" },
                  ]}
                />

                <div className="mb-8">
                  <h3 className="mb-3 font-mono font-black text-lg text-slate-900 uppercase">
                    Reality check:
                  </h3>
                  <p className="mb-3 text-sm font-medium text-slate-700">
                    This plan could go wrong if ________.
                  </p>
                  <textarea
                    disabled={isMutationLocked}
                    value={realityCheck}
                    onChange={(e) => setRealityCheck(e.target.value)}
                    className="w-full min-h-[110px] rounded-2xl border-2 border-slate-900 bg-slate-50 p-4 text-sm text-slate-900 outline-none disabled:bg-slate-200 disabled:text-slate-500 disabled:opacity-70"
                    placeholder="Type your response here..."
                  />
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  {isMutationLocked && mutationImage && mutationStyle && (
                    <div className="mb-8 rounded-3xl border-4 border-slate-900 bg-white-100 p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
                      <h3 className="font-mono font-black text-xl text-slate-900 uppercase mb-2">
                        Your Monster Mutation
                      </h3>

                      <p className="mb-4 font-mono font-bold text-sm uppercase text-pink-600">
                        New assigned style:{" "}
                        <span
                          style={{ color: RESULTS_STYLES[mutationStyle].color }}
                        >
                          {RESULTS_STYLES[mutationStyle].name} ({mutationStyle})
                        </span>
                      </p>

                      <img
                        src={mutationImage}
                        alt="Monster mutation"
                        className="w-full max-h-[320px] object-contain rounded-2xl bg-white"
                      />
                    </div>
                  )}

                  {isMutationLocked && (
                    <div className="mb-8">
                      <h3 className="mb-3 font-mono font-black text-lg text-slate-900 uppercase">
                        Considering the monster mutation, what would you change
                        in your Ban-ish Blueprint? Why?
                      </h3>

                      <textarea
                        value={mutationReflection}
                        onChange={(e) => setMutationReflection(e.target.value)}
                        className="w-full min-h-[130px] rounded-2xl border-4 border-slate-900 bg-white p-4 text-sm text-slate-900 outline-none shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]"
                        placeholder="Type your response here..."
                      />
                    </div>
                  )}

                  <div className="mt-8 flex flex-wrap gap-3">
                    {!isMutationLocked ? (
                      <button
                        onClick={() => {
                          setMutationImage(null);
                          setHasRevealedMutation(false);
                          setShowMutationPopup(true);
                          setIsMutationLocked(true);
                        }}
                        className="bg-slate-900 hover:bg-slate-800 text-white font-mono font-bold py-3 px-5 rounded-xl border-2 border-slate-900 cursor-pointer flex items-center gap-2"
                      >
                        Next
                        <ArrowRight size={16} />
                      </button>
                    ) : (
                      <button
                        onClick={handleDownloadBlueprint}
                        className="bg-pink-400 hover:bg-pink-300 text-slate-950 font-mono font-bold py-3 px-5 rounded-xl border-2 border-slate-900 cursor-pointer flex items-center gap-2"
                      >
                        <FileText size={16} />
                        Download My Ban-ish Blueprint
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {showMutationPopup && (
            <motion.div
              key="mutation-popup"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
            >
              <motion.div
                initial={{ scale: 0.6, y: -20, rotate: -2 }}
                animate={{ scale: 1, y: 0, rotate: 0 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="relative max-w-xl w-full bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[10px_10px_0px_0px_rgba(15,23,42,1)]"
              >
                {!hasRevealedMutation ? (
                  <>
                    <h2 className="font-mono font-black text-2xl md:text-3xl text-slate-900 uppercase">
                      WAIT! YOU&apos;VE ENCOUNTERED A MONSTER MUTATION.
                    </h2>

                    <p className="mt-2 mb-5 font-mono font-bold text-sm md:text-base text-pink-600 uppercase">
                      Please wait for further instructions.
                    </p>

                    <motion.div
                      animate={{
                        scale: [1, 1.08, 1],
                      }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="mb-5 rounded-2xl bg-white-100 p-3"
                    >
                      <img
                        src="/src/assets/images/mutated.png"
                        alt="Warning mutation"
                        className="w-full max-h-[320px] object-contain"
                      />
                    </motion.div>

                    <div className="mt-5 flex justify-center">
                      <button
                        onClick={() => {
                          const possibleMutationStyles = (
                            Object.keys(MUTATION_MUTATIONS) as Framework[]
                          ).filter((style) => style !== primaryResultStyle);

                          const randomStyle =
                            possibleMutationStyles[
                              Math.floor(
                                Math.random() * possibleMutationStyles.length,
                              )
                            ];

                          setMutationStyle(randomStyle);
                          setMutationImage(MUTATION_MUTATIONS[randomStyle]);
                          setHasRevealedMutation(true);
                        }}
                        className="bg-slate-900 hover:bg-slate-800 text-white font-mono font-bold py-3 px-6 rounded-xl border-2 border-slate-900 cursor-pointer flex items-center gap-2"
                      >
                        Next
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <h2 className="font-mono font-black text-2xl md:text-3xl text-slate-900 uppercase">
                      Monster Mutation Revealed!{" "}
                      {mutationStyle && (
                        <p className="mt-2 mb-5 font-mono font-black text-lg text-slate-900 uppercase">
                          Your new Banishing Style is:{" "}
                          <span
                            style={{
                              color: RESULTS_STYLES[mutationStyle].color,
                            }}
                          >
                            {RESULTS_STYLES[mutationStyle].name} (
                            {mutationStyle})
                          </span>
                        </p>
                      )}
                    </h2>

                    <p className="mt-2 mb-5 font-mono font-bold text-sm md:text-base text-pink-600 uppercase">
                      Now reconsider your Ban-ish Blueprint.
                    </p>

                    {mutationImage && (
                      <div className="rounded-2xl border-4 border-slate-900 bg-white-100 p-3">
                        <img
                          src={mutationImage}
                          alt="Monster mutation"
                          className="w-full max-h-[420px] object-contain"
                        />
                      </div>
                    )}

                    <div className="mt-5 flex justify-center">
                      <button
                        onClick={() => setShowMutationPopup(false)}
                        className="bg-slate-900 hover:bg-slate-800 text-white font-mono font-bold py-3 px-6 rounded-xl border-2 border-slate-900 cursor-pointer flex items-center gap-2"
                      >
                        Continue
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
