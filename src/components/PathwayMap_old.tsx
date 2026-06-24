import React from 'react';
import { motion } from 'motion/react';
import { Question, Framework } from '../types';

interface PathwayMapProps {
  questions: Question[];
  currentQuestionIndex: number;
  answers: Record<number, Framework>;
  answersLetter: Record<number, 'A' | 'B' | 'C' | 'D'>;
  onNavigate: (index: number) => void;
  onSelectOption?: (questionId: number, letter: 'A' | 'B' | 'C' | 'D', framework: Framework) => void;
  isCompleted: boolean;
  onViewResults?: () => void;
}

type Point = { x: number; y: number };
type Edge = { from: number; to: number; branch: 0 | 1 };

const pickChild = (letter?: 'A' | 'B' | 'C' | 'D') => (letter === 'C' || letter === 'D' ? 1 : 0);

export const PathwayMap: React.FC<PathwayMapProps> = ({
  questions,
  currentQuestionIndex,
  answersLetter,
  onNavigate,
  isCompleted,
  onViewResults,
}) => {
  // Narrower viewBox + larger radii = nodes stay big even inside the app panel.
  const width = 980;
  const height = 1600;
  const cardY = 1510;

  // 20 total nodes arranged like an old teen-magazine flowchart: intentionally uneven, tall, and hand-laid-out.
  // Every node after START still has exactly one incoming path, but the visual spacing is deliberately NOT symmetrical.
const nodes: Point[] = [
  { x: 160, y: 90 },

  { x: 90, y: 285 },
  { x: 430, y: 235 },

  { x: 55, y: 505 },
  { x: 250, y: 435 },
  { x: 430, y: 500 },
  { x: 770, y: 390 },

  { x: 45, y: 760 },
  { x: 180, y: 655 },
  { x: 305, y: 800 },
  { x: 455, y: 665 },
  { x: 545, y: 855 },
  { x: 675, y: 705 },
  { x: 790, y: 895 },
  { x: 910, y: 625 },

  { x: 90, y: 1110 },
  { x: 240, y: 1010 },
  { x: 390, y: 1175 },
  { x: 560, y: 1045 },
  { x: 735, y: 1210 },
];

const edges: Edge[] = [
  { from: 0, to: 1, branch: 0 }, { from: 0, to: 2, branch: 1 },

  { from: 1, to: 3, branch: 0 }, { from: 1, to: 4, branch: 1 },
  { from: 2, to: 5, branch: 0 }, { from: 2, to: 6, branch: 1 },

  { from: 3, to: 7, branch: 0 }, { from: 3, to: 8, branch: 1 },
  { from: 4, to: 9, branch: 0 }, { from: 4, to: 10, branch: 1 },
  { from: 5, to: 10, branch: 0 }, { from: 5, to: 11, branch: 1 },
  { from: 6, to: 12, branch: 0 }, { from: 6, to: 14, branch: 1 },

  { from: 7, to: 15, branch: 0 }, { from: 7, to: 16, branch: 1 },
  { from: 8, to: 16, branch: 0 }, { from: 8, to: 17, branch: 1 },
  { from: 9, to: 17, branch: 0 }, { from: 9, to: 18, branch: 1 },
  { from: 10, to: 18, branch: 0 }, { from: 10, to: 19, branch: 1 },
  { from: 11, to: 15, branch: 0 }, { from: 11, to: 19, branch: 1 },
  { from: 12, to: 16, branch: 0 }, { from: 12, to: 18, branch: 1 },
  { from: 14, to: 17, branch: 0 }, { from: 14, to: 19, branch: 1 },
];

const childMap = new Map<number, [number, number?]>([
  [0, [1, 2]],
  [1, [3, 4]],
  [2, [5, 6]],
  [3, [7, 8]],
  [4, [9, 10]],
  [5, [10, 11]],
  [6, [12, 14]],

  [7, [15, 16]],
  [8, [16, 17]],
  [9, [17, 18]],
  [10, [18, 19]],
  [11, [15, 19]],
  [12, [16, 18]],
  [14, [17, 19]],
]);

const resultCards = [
  { x: 55, y: cardY, w: 145, h: 180, label: 'locked', rotate: -2 },
  { x: 220, y: cardY + 22, w: 145, h: 180, label: 'locked', rotate: 1.5 },
  { x: 385, y: cardY - 2, w: 145, h: 180, label: 'locked', rotate: -1 },
  { x: 550, y: cardY + 20, w: 145, h: 180, label: 'secret', rotate: 2 },
];

const terminalToCard: Array<{ from: number; card: number }> = [
  { from: 15, card: 0 },
  { from: 16, card: 1 },
  { from: 17, card: 2 },
  { from: 18, card: 3 },
  { from: 19, card: 3 },
];

  const colourForLetter = (letter?: 'A' | 'B' | 'C' | 'D') => {
    switch (letter) {
      case 'A': return '#ec4899';
      case 'B': return '#a3e635';
      case 'C': return '#22d3ee';
      case 'D': return '#8b5cf6';
      default: return '#f8fafc';
    }
  };

  const route = React.useMemo(() => {
    const nextRoute = [0];
    for (const q of questions) {
      const current = nextRoute[nextRoute.length - 1];
      const choices = childMap.get(current);
      const letter = answersLetter[q.id];
      if (!choices || !letter) break;
      nextRoute.push(choices[pickChild(letter)] ?? choices[0]);
    }
    return nextRoute;
  }, [answersLetter, questions]);

  const activeNodeIndex = route[route.length - 1] ?? 0;
  const activePoint = nodes[activeNodeIndex];
  const answeredCount = questions.filter(q => answersLetter[q.id]).length;

  const edgeIsSelected = (edge: Edge) => route.some((node, i) => i < route.length - 1 && node === edge.from && route[i + 1] === edge.to);
  const nodeQuestionIndex = (nodeIndex: number) => Math.min(Math.max(route.indexOf(nodeIndex) - 1, 0), questions.length - 1);
  const pathTo = (a: Point, b: Point, edge: Edge) => {
    // Orthogonal 90s-quiz style paths. The midline is unique per edge, so paths feel hand-drawn without crossing.
    const spread = edge.branch === 0 ? -18 : 18;
    const midY = Math.round((a.y + b.y) / 2 + spread);
    return `M ${a.x} ${a.y + 64} V ${midY} H ${b.x} V ${b.y - 64}`;
  };
  const cardPath = (a: Point, card: typeof resultCards[number]) => {
    const cardCenter = card.x + card.w / 2;
    const midY = Math.max(a.y + 105, card.y - 120);
    return `M ${a.x} ${a.y + 66} V ${midY} H ${cardCenter} V ${card.y - 10}`;
  };

  return (
    <div className="relative overflow-hidden rounded-[2rem] border-4 border-slate-950 bg-[#101522] p-3 shadow-[8px_8px_0px_0px_rgba(236,72,153,1)] rotate-[-0.5deg]">
      <div className="absolute -top-2 left-8 z-20 rotate-[-4deg] border-2 border-slate-950 bg-pink-500 px-3 py-1 font-mono text-[10px] font-black uppercase tracking-widest text-white shadow-[3px_3px_0_#0f172a]">branching map</div>
      <div className="absolute right-5 top-5 z-20 rotate-[7deg] rounded-full border-2 border-slate-950 bg-cyan-300 px-3 py-1 font-mono text-[9px] font-black uppercase text-slate-950 shadow-[2px_2px_0_#0f172a]">20 big nodes</div>

      <div className="relative rounded-[1.6rem] border-2 border-slate-950 bg-[#f8fafc] p-3 shadow-inner">
        <div className="absolute inset-0 opacity-[0.1] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#0f172a 1px, transparent 1px), linear-gradient(90deg, #0f172a 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        <div className="relative mb-3 flex items-start justify-between gap-2 border-b-2 border-dashed border-slate-900/50 pb-3">
          <div className="rotate-[-2deg] bg-white px-3 py-2 shadow-sm border-2 border-slate-900">
            <p className="font-mono text-[9px] font-black uppercase tracking-[0.22em] text-pink-600">big node route map</p>
            <h3 className="font-mono text-xl xl:text-2xl font-black uppercase leading-none text-slate-950">which path opens?</h3>
          </div>
          <div className="rounded-xl border-2 border-slate-950 bg-lime-300 px-3 py-2 text-right font-mono text-[10px] font-black uppercase text-slate-950 shadow-[2px_2px_0_#0f172a]">stop<br />{Math.min(currentQuestionIndex + 1, questions.length)}/{questions.length}</div>
        </div>

        <svg width="100%" height="auto" viewBox={`0 0 ${width} ${height}`} className="relative z-10 block overflow-visible select-none">
          <defs>
            <filter id="soft-shadow" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="4" dy="5" stdDeviation="1.5" floodOpacity="0.35" /></filter>
          </defs>

          {edges.map((edge) => {
            const a = nodes[edge.from];
            const b = nodes[edge.to];
            const selected = edgeIsSelected(edge);
            const letter = selected ? answersLetter[questions[Math.max(0, route.indexOf(edge.to) - 1)]?.id] : undefined;
            const d = pathTo(a, b, edge);
            return (
              <g key={`edge-${edge.from}-${edge.to}`}>
<path
  d={d}
  fill="none"
  stroke="#475569"
  strokeWidth={selected ? 9 : 5}
  strokeLinecap="round"
  strokeDasharray={selected ? "14 14" : "10 16"}
  opacity={selected ? 0.95 : 0.42}
/>

<path
  d={d}
  fill="none"
  stroke={selected ? colourForLetter(letter) : '#94a3b8'}
  strokeWidth={selected ? 6 : 4}
  strokeLinecap="round"
  strokeDasharray={selected ? "16 14" : "10 16"}
  opacity={selected ? 0.98 : 0.55}
/>
                {selected && <motion.path d={d} fill="none" stroke={colourForLetter(letter)} strokeWidth="9" strokeLinecap="round" strokeDasharray="22 16" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, ease: 'easeInOut' }} />}
              </g>
            );
          })}

          {terminalToCard.map((link) => {
            const card = resultCards[link.card];
            const d = cardPath(nodes[link.from], card);
            const selected = isCompleted && route.includes(link.from);
            return <path key={`card-${link.from}-${link.card}`} d={d} fill="none" stroke={selected ? '#a3e635' : '#0f172a'} strokeWidth={selected ? 8 : 5} strokeDasharray={selected ? "16 14" : "10 16"}
opacity={selected ? 0.95 : 0.45}/>;
          })}

          {nodes.map((p, i) => {
            const isStart = i === 0;
            const visited = route.includes(i);
            const isActive = i === activeNodeIndex && !isCompleted;
            const qIndex = nodeQuestionIndex(i);
            const clickable = visited && !isStart;
            return (
              <g key={`node-${i}`} onClick={() => clickable && onNavigate(qIndex)} className={clickable ? 'cursor-pointer' : 'cursor-default'} filter="url(#soft-shadow)">
                <motion.circle cx={p.x + 8} cy={p.y + 10} r="64" fill="#0f172a" opacity="0.35" />
                <motion.circle cx={p.x} cy={p.y} r={isActive ? 76 : 64} fill={isStart ? '#ec4899' : visited ? '#ffffff' : '#dbeafe'} stroke="#0f172a" strokeWidth="8" animate={isActive ? { scale: [1, 1.1, 1] } : { scale: 1 }} transition={{ repeat: isActive ? Infinity : 0, duration: 1.25 }} style={{ transformOrigin: `${p.x}px ${p.y}px` }} />
                <text x={p.x} y={p.y + 12} textAnchor="middle" className={`font-mono text-[40px] font-black ${isStart ? 'fill-white' : 'fill-slate-950'}`}>{isStart ? '★' : i}</text>
                {visited && !isStart && <circle cx={p.x + 47} cy={p.y - 47} r="19" fill={colourForLetter(answersLetter[questions[qIndex]?.id])} stroke="#0f172a" strokeWidth="5" />}
              </g>
            );
          })}

          {!isCompleted && (
            <motion.g animate={{ x: activePoint.x, y: activePoint.y }} transition={{ type: 'spring', stiffness: 120, damping: 14 }}>
              <motion.circle r="88" fill="#ec4899" opacity="0.22" animate={{ scale: [0.7, 1.35, 0.7], opacity: [0.3, 0.05, 0.3] }} transition={{ repeat: Infinity, duration: 1.25, ease: 'easeInOut' }} />
              <text x="-62" y="-92" className="font-mono text-[15px] font-black fill-slate-950">you are here!</text>
              <path d="M -10 -46 L -2 -16 L -34 -24" fill="#0f172a" />
            </motion.g>
          )}

          {resultCards.map((card, idx) => (
            <g key={card.label + idx} transform={`rotate(${card.rotate} ${card.x + card.w / 2} ${card.y + card.h / 2})`} filter="url(#soft-shadow)">
              <rect x={card.x} y={card.y} width={card.w} height={card.h} rx="18" fill="#ffffff" stroke="#0f172a" strokeWidth="7" />
              <text x={card.x + card.w / 2} y={card.y + 100} textAnchor="middle" className="font-mono text-[88px] font-black fill-slate-950">?</text>
              <rect x={card.x + 18} y={card.y + 126} width={card.w - 36} height="30" rx="7" fill="#ec4899" stroke="#0f172a" strokeWidth="5" />
              <text x={card.x + card.w / 2} y={card.y + 147} textAnchor="middle" className="font-mono text-[12px] font-black uppercase fill-white">{card.label}</text>
            </g>
          ))}

          {isCompleted && (
            <g onClick={onViewResults} className="cursor-pointer" filter="url(#soft-shadow)">
              <motion.rect x="245" y="1320" width="270" height="88" rx="18" fill="#a3e635" stroke="#0f172a" strokeWidth="8" animate={{ scale: [1, 1.04, 1] }} transition={{ repeat: Infinity, duration: 1.1 }} style={{ transformOrigin: '380px 1364px' }} />
              <text x="380" y="1355" textAnchor="middle" className="font-mono text-[19px] font-black uppercase fill-slate-950">View Results</text>
              <text x="380" y="1384" textAnchor="middle" className="font-mono text-[12px] font-black uppercase fill-slate-900">monster reveal!</text>
            </g>
          )}
        </svg>
      </div>

      <div className="relative z-10 mt-3 grid grid-cols-2 gap-2 font-mono text-[10px] font-black uppercase text-white">
        <div className="rotate-[-1.5deg] border-2 border-slate-950 bg-pink-500 px-2 py-2 shadow-[2px_2px_0_#0f172a]">answered: {answeredCount}</div>
        <div className="rotate-[1.5deg] border-2 border-slate-950 bg-purple-500 px-2 py-2 text-right shadow-[2px_2px_0_#0f172a]">{isCompleted ? 'route complete!' : 'pick one of two exits!'}</div>
      </div>
    </div>
  );
};
