import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Question, Framework, AnswerLetter } from '../types';

const FRAMEWORK_COLORS: Record<Framework, string> = {
  Care: '#ec4899',
  Justice: '#3b82f6',
  Critique: '#14b8a6',
  Profession: '#f59e0b',
};

interface PathwayMapProps {
  questions: Question[];
  currentNodeIndex: number;
  answers: Record<number, Framework>;
  answersLetter: Record<number, AnswerLetter>;
  onNavigate: (index: number) => void;
  onSelectOption?: (questionId: number, letter: AnswerLetter, framework: Framework) => void;
  isCompleted: boolean;
  onViewResults?: () => void;
  showResultReveal?: boolean;
  revealedStyle?: Framework | null;
  resultStyleData?: {
    name: string;
    lens: string;
    tagline: string;
    description: string;
    strength: string;
    risk: string;
    motto: string;
    color: string;
    image: string;
  } | null;
  onOpenResultsMetrics?: () => void;
}

type Point = { x: number; y: number };
type Edge = { from: number; to: number; branch: 0 | 1 };

const pickChild = (letter?: AnswerLetter) => (letter === 'B' ? 1 : 0);

export const PathwayMap: React.FC<PathwayMapProps> = ({
  questions,
  currentNodeIndex,
  answers,
  answersLetter,
  onNavigate,
  isCompleted,
  onViewResults,
  showResultReveal = false,
  revealedStyle = null,
  resultStyleData = null,
  onOpenResultsMetrics,
}) => {
  const width = 980;
  const height = 1760;
  const cardY = 1480;

  const nodes: Point[] = [
    { x: 160, y: 90 },
    { x: 90, y: 285 }, { x: 430, y: 235 },
    { x: 55, y: 505 }, { x: 250, y: 435 }, { x: 430, y: 500 }, { x: 770, y: 390 },
    { x: 45, y: 760 }, { x: 180, y: 655 }, { x: 305, y: 800 }, { x: 455, y: 665 },
    { x: 545, y: 855 }, { x: 675, y: 705 }, { x: 790, y: 895 }, { x: 910, y: 625 },
    { x: 90, y: 1110 }, { x: 240, y: 1010 }, { x: 390, y: 1175 }, { x: 560, y: 1045 }, { x: 735, y: 1210 },
  ];

  const edges: Edge[] = [
    { from: 0, to: 1, branch: 0 }, { from: 0, to: 2, branch: 1 },
    { from: 1, to: 3, branch: 0 }, { from: 1, to: 4, branch: 1 },
    { from: 2, to: 5, branch: 0 }, { from: 2, to: 6, branch: 1 },
    { from: 3, to: 7, branch: 0 }, { from: 3, to: 8, branch: 1 },
    { from: 4, to: 9, branch: 0 }, { from: 4, to: 10, branch: 1 },
    { from: 5, to: 10, branch: 0 }, { from: 5, to: 11, branch: 1 },
    { from: 6, to: 12, branch: 0 }, { from: 6, to: 13, branch: 1 },
    { from: 7, to: 15, branch: 0 }, { from: 7, to: 16, branch: 1 },
    { from: 8, to: 16, branch: 0 }, { from: 8, to: 17, branch: 1 },
    { from: 9, to: 17, branch: 0 }, { from: 9, to: 18, branch: 1 },
    { from: 10, to: 18, branch: 0 }, { from: 10, to: 19, branch: 1 },
    { from: 11, to: 15, branch: 0 }, { from: 11, to: 19, branch: 1 },
    { from: 12, to: 16, branch: 0 }, { from: 12, to: 18, branch: 1 },
    { from: 13, to: 17, branch: 0 }, { from: 13, to: 19, branch: 1 },
  ];

  const childMap = new Map<number, [number, number?]>([
    [0, [1, 2]], [1, [3, 4]], [2, [5, 6]], [3, [7, 8]],
    [4, [9, 10]], [5, [10, 11]], [6, [12, 13]],
    [7, [15, 16]], [8, [16, 17]], [9, [17, 18]],
    [10, [18, 19]], [11, [15, 19]], [12, [16, 18]], [13, [17, 19]],
  ]);

  const resultCards = [
    { x: 35, y: cardY - 8, w: 190, h: 230, rotate: -2 },
    { x: 270, y: cardY + 10, w: 190, h: 230, rotate: 1.5 },
    { x: 505, y: cardY - 18, w: 190, h: 230, rotate: -1 },
    { x: 740, y: cardY + 6, w: 190, h: 230, rotate: 2 },
  ];

  const terminalToCard: Array<{ from: number; card: number }> = [
    { from: 15, card: 0 },
    { from: 16, card: 1 },
    { from: 17, card: 2 },
    { from: 18, card: 3 },
    { from: 19, card: 3 },
  ];

  const frameworkCardIndex: Record<Framework, number> = {
    Care: 0,
    Justice: 1,
    Critique: 2,
    Profession: 3,
  };

  const colourForFramework = (framework?: Framework) => {
  return framework ? FRAMEWORK_COLORS[framework] : '#94a3b8';
};

  const revealedCardIndex = revealedStyle ? frameworkCardIndex[revealedStyle] : null;

  const questionByNode = React.useMemo(() => {
    return new Map<number, Question>(questions.map(q => [q.nodeId, q]));
  }, [questions]);

  const route = React.useMemo(() => {
    const nextRoute = [0];

    while (nextRoute.length < 5) {
      const currentNode = nextRoute[nextRoute.length - 1];
      const question = questionByNode.get(currentNode);
      const choices = childMap.get(currentNode);
      const letter = question ? answersLetter[question.id] : undefined;

      if (!choices || !letter) break;

      nextRoute.push(choices[pickChild(letter)] ?? choices[0]);
    }

    return nextRoute;
  }, [answersLetter, questionByNode]);

  const activeNodeIndex = currentNodeIndex;
  const activePoint = nodes[activeNodeIndex] ?? nodes[0];

  const edgeIsSelected = (edge: Edge) =>
    route.some((node, i) => i < route.length - 1 && node === edge.from && route[i + 1] === edge.to);

  const nodeQuestion = (nodeIndex: number) => questionByNode.get(nodeIndex);

  const pathTo = (a: Point, b: Point, edge: Edge, edgeIndex: number) => {
    const laneOffset = ((edgeIndex % 5) - 2) * 12;
    const spread = edge.branch === 0 ? -22 : 22;
    const midY = Math.round((a.y + b.y) / 2 + spread + laneOffset);
    return `M ${a.x} ${a.y + 64} V ${midY} H ${b.x} V ${b.y - 64}`;
  };

  const cardPath = (a: Point, card: typeof resultCards[number], idx: number) => {
    const cardCenter = card.x + card.w / 2;
    const lane = card.y - 120 - idx * 18;
    return `M ${a.x} ${a.y + 66} V ${lane} H ${cardCenter} V ${card.y - 10}`;
  };

  return (
    <div className="relative rounded-[2rem] border-4 border-slate-950 bg-[#101522] p-3 shadow-[8px_8px_0px_0px_rgba(236,72,153,1)] rotate-[-0.5deg] overflow-visible">
      <div className="relative rounded-[1.6rem] border-2 border-slate-950 bg-[#f8fafc] p-3 pb-14 shadow-inner overflow-visible">
        <div
          className="absolute inset-0 opacity-[0.1] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(#0f172a 1px, transparent 1px), linear-gradient(90deg, #0f172a 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        <div className="relative mb-3 flex items-start justify-between gap-2 border-b-2 border-dashed border-slate-900/50 pb-3">
          <div className="rotate-[-2deg] bg-white px-3 py-2 shadow-sm border-2 border-slate-900">
            <p className="font-mono text-[9px] font-black uppercase tracking-[0.22em] text-pink-600">QUIZ MAP</p>
            <h3 className="font-mono text-xl xl:text-2xl font-black uppercase leading-none text-slate-950">
              WHAT IS YOUR ETHICAL LENS?
            </h3>
          </div>
        </div>

        <svg width="100%" height="auto" viewBox={`0 0 ${width} ${height}`} className="relative z-10 block overflow-visible select-none">
          <defs>
            <filter id="soft-shadow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="4" dy="5" stdDeviation="1.5" floodOpacity="0.35" />
            </filter>
          </defs>

          {edges.map((edge, edgeIndex) => {
            const a = nodes[edge.from];
            const b = nodes[edge.to];
            const selected = edgeIsSelected(edge);
            const edgeQuestion = questionByNode.get(edge.from);
            const selectedFramework = selected && edgeQuestion ? answers[edgeQuestion.id] : undefined;
            const d = pathTo(a, b, edge, edgeIndex);

            return (
              <g key={`edge-${edge.from}-${edge.to}`}>
                <path d={d} fill="none" stroke="#475569" strokeWidth={selected ? 9 : 5} strokeLinecap="round" strokeDasharray={selected ? '14 14' : '10 16'} opacity={selected ? 0.95 : 0.42} />
                <path d={d} fill="none" stroke={selected ? colourForFramework(selectedFramework) : '#94a3b8'} strokeWidth={selected ? 6 : 4} strokeLinecap="round" strokeDasharray={selected ? '16 14' : '10 16'} opacity={selected ? 0.98 : 0.55} />
                {selected && (
                  <motion.path d={d} fill="none" stroke={colourForFramework(selectedFramework)} strokeWidth="7" strokeLinecap="round" strokeDasharray="16 14" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, ease: 'easeInOut' }} />
                )}
              </g>
            );
          })}

          {terminalToCard.map((link, idx) => {
            const card = resultCards[link.card];
            const d = cardPath(nodes[link.from], card, idx);
            const selected = isCompleted && route.includes(link.from);

            return (
              <path key={`card-${link.from}-${link.card}`} d={d} fill="none" stroke={selected ? '#a3e635' : '#0f172a'} strokeWidth={selected ? 8 : 5} strokeLinecap="round" strokeDasharray={selected ? '16 14' : '10 16'} opacity={selected ? 0.95 : 0.45} />
            );
          })}

          {nodes.map((p, i) => {
            const isStart = i === 0;
            const visited = route.includes(i);
            const isActive = i === activeNodeIndex && !isCompleted;
            const question = nodeQuestion(i);
            const nodeAnswer = question ? answers[question.id] : undefined;
            const clickable = visited && !isStart;

            return (
              <g key={`node-${i}`} onClick={() => clickable && onNavigate(i)} className={clickable ? 'cursor-pointer' : 'cursor-default'} filter="url(#soft-shadow)">
                <motion.circle cx={p.x + 8} cy={p.y + 10} r="64" fill="#0f172a" opacity="0.35" />
                <motion.circle
                  cx={p.x}
                  cy={p.y}
                  r={isActive ? 76 : 64}
                  fill={isStart ? '#ec4899' : visited ? '#ffffff' : '#dbeafe'}
                  stroke="#0f172a"
                  strokeWidth="8"
                  animate={isActive ? { scale: [1, 1.1, 1] } : { scale: 1 }}
                  transition={{ repeat: isActive ? Infinity : 0, duration: 1.25 }}
                  style={{ transformOrigin: `${p.x}px ${p.y}px` }}
                />
                <text
                  x={p.x}
                  y={p.y + 12}
                  textAnchor="middle"
                  className={`font-mono text-[40px] font-black ${isStart ? 'fill-white' : 'fill-slate-950'}`}
                >
                  {isStart ? '★' : visited || isActive ? i : '?'}
                </text>
                {visited && !isStart && (
                 <circle
  cx={p.x + 47}
  cy={p.y - 47}
  r="19"
  fill={colourForFramework(nodeAnswer)}
  stroke="#0f172a"
  strokeWidth="5"
/>
                )}
              </g>
            );
          })}

          {!isCompleted && (
            <motion.g animate={{ x: activePoint.x, y: activePoint.y }} transition={{ type: 'spring', stiffness: 120, damping: 14 }}>
              <motion.circle r="88" fill="#ec4899" opacity="0.22" animate={{ scale: [0.7, 1.35, 0.7], opacity: [0.3, 0.05, 0.3] }} transition={{ repeat: Infinity, duration: 1.25, ease: 'easeInOut' }} />
            </motion.g>
          )}

          {resultCards.map((card, idx) => {
            const isRevealCard = showResultReveal && revealedCardIndex === idx;
            const isDimmed = showResultReveal && revealedCardIndex !== idx;

            return (
              <g
                key={`result-card-${idx}`}
                transform={`rotate(${card.rotate} ${card.x + card.w / 2} ${card.y + card.h / 2})`}
                filter="url(#soft-shadow)"
                opacity={isDimmed ? 0.24 : 1}
              >
                {!isRevealCard && (
                  <>
                    <rect x={card.x} y={card.y} width={card.w} height={card.h} rx="20" fill="#ffffff" stroke="#0f172a" strokeWidth="7" />
                    <rect x={card.x + 8} y={card.y + 8} width={card.w - 16} height={card.h - 16} rx="16" fill="#ffffff" stroke="#ec4899" strokeWidth="4" opacity="0.9" />
                    <text x={card.x + card.w / 2} y={card.y + 145} textAnchor="middle" className="font-mono text-[118px] font-black fill-slate-950">?</text>
                  </>
                )}
              </g>
            );
          })}

          {isCompleted && !showResultReveal && (
            <g onClick={onViewResults} className="cursor-pointer" filter="url(#soft-shadow)">
              <motion.rect
                x="355"
                y="1330"
                width="270"
                height="88"
                rx="18"
                fill="#a3e635"
                stroke="#0f172a"
                strokeWidth="8"
                animate={{ scale: [1, 1.04, 1] }}
                transition={{ repeat: Infinity, duration: 1.1 }}
                style={{ transformOrigin: '490px 1374px' }}
              />
              <text x="490" y="1365" textAnchor="middle" className="font-mono text-[19px] font-black uppercase fill-slate-950">View Results</text>
              <text x="490" y="1394" textAnchor="middle" className="font-mono text-[12px] font-black uppercase fill-slate-900">flip the card!</text>
            </g>
          )}
        </svg>

        <AnimatePresence>
          {showResultReveal && revealedCardIndex !== null && resultStyleData && (
            <motion.div
              className="absolute inset-0 z-40 flex items-center justify-center rounded-[1.6rem] bg-slate-950/50 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="relative"
                initial={{ scale: 0.42, y: 180, rotate: -5 }}
                animate={{ scale: 1.08, y: 0, rotate: 0 }}
                transition={{ duration: 0.85, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <div className="[perspective:2000px]">
                  <motion.div
                    className="relative h-[440px] w-[315px] md:h-[510px] md:w-[385px] [transform-style:preserve-3d]"
                    initial={{ rotateY: 0 }}
                    animate={{ rotateY: 180 }}
                    transition={{ duration: 0.9, delay: 0.12, ease: 'easeInOut' }}
                  >
                    <div className="absolute inset-0 overflow-hidden rounded-[2rem] border-4 border-slate-900 bg-white shadow-[10px_10px_0px_0px_rgba(15,23,42,1)] [backface-visibility:hidden]">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(236,72,153,0.18),_transparent_38%),radial-gradient(circle_at_bottom_right,_rgba(34,211,238,0.18),_transparent_42%)]" />
                      <div className="relative flex h-full flex-col items-center justify-center p-8">
                        <div className="font-mono text-[140px] font-black leading-none text-slate-900">?</div>
                        <p className="mt-3 font-mono text-xs font-black uppercase tracking-[0.25em] text-pink-600">
                          Revealing your lens...
                        </p>
                      </div>
                    </div>

                    <div className="absolute inset-0 overflow-hidden rounded-[2rem] border-4 border-slate-900 bg-white shadow-[10px_10px_0px_0px_rgba(15,23,42,1)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                      <div className="absolute inset-0">
                        <img
                          src={resultStyleData.image}
                          alt={resultStyleData.name}
                          className="h-full w-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                      </div>

                      <div className="absolute inset-x-0 bottom-0 p-5 text-white md:p-6">
                        <div
                          className="mb-3 inline-block rounded-full border-2 border-white/90 px-3 py-1 font-mono text-[10px] font-black uppercase tracking-[0.22em]"
                          style={{ backgroundColor: resultStyleData.color }}
                        >
                          {resultStyleData.lens}
                        </div>

                        <h3 className="mb-2 font-mono text-2xl font-black uppercase leading-none md:text-3xl">
                          {resultStyleData.name}
                        </h3>

                        <p className="mb-4 font-mono text-[11px] font-black uppercase tracking-[0.16em] text-white/90 md:text-xs">
                          {resultStyleData.tagline}
                        </p>

                        <button
                          onClick={onOpenResultsMetrics}
                          className="w-full rounded-2xl border-4 border-slate-900 bg-white py-3 font-mono text-sm font-black uppercase text-slate-950 shadow-[4px_4px_0px_0px_rgba(236,72,153,1)] transition-all hover:-translate-y-0.5 md:text-base"
                        >
                          View Results Metrics
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
