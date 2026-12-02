import React, { useState, useEffect, useRef } from 'react';

// ==========================================
// 1. 遊戲資料定義 (Colors, Recipes & Toys)
// ==========================================
const COLORS = [
  { id: 'yellow', name: 'yellow', zh: '黃色', hex: '#FACC15', border: '#CA8A04', textDark: true },
  { id: 'pink',   name: 'pink',   zh: '粉紅色', hex: '#F472B6', border: '#DB2777', textDark: false },
  { id: 'red',    name: 'red',    zh: '紅色', hex: '#EF4444', border: '#B91C1C', textDark: false },
  { id: 'green',  name: 'green',  zh: '綠色', hex: '#22C55E', border: '#15803D', textDark: false },
  { id: 'blue',   name: 'blue',   zh: '藍色', hex: '#3B82F6', border: '#1D4ED8', textDark: false },
  { id: 'purple', name: 'purple', zh: '紫色', hex: '#A855F7', border: '#7E22CE', textDark: false },
  { id: 'orange', name: 'orange', zh: '橘色', hex: '#F97316', border: '#C2410C', textDark: false }
];

const MIX_RECIPES = [
  { c1: 'red',    c2: 'yellow', result: 'orange' },
  { c1: 'blue',   c2: 'yellow', result: 'green'  },
  { c1: 'red',    c2: 'blue',   result: 'purple' },
  { c1: 'yellow', c2: 'red',    result: 'orange' },
  { c1: 'yellow', c2: 'blue',   result: 'green'  },
  { c1: 'blue',   c2: 'red',    result: 'purple' }
];

// 動態著色玩具 SVG 元件
const ToyIllustration = ({ toyId, hex, stroke }) => {
  switch (toyId) {
    case 'yo-yo':
      return (
        <svg viewBox="0 0 120 120" className="w-32 h-32 sm:w-40 sm:h-40 drop-shadow-md">
          <path d="M60 10 Q 90 25, 75 45 T 60 65" fill="none" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" strokeDasharray="4 2" />
          <circle cx="60" cy="75" r="35" fill={hex} stroke={stroke} strokeWidth="5" />
          <circle cx="60" cy="75" r="22" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="4" />
          <circle cx="60" cy="75" r="8" fill="#FFFFFF" stroke={stroke} strokeWidth="3" />
          <path d="M40 55 A 28 28 0 0 1 70 50" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'ball':
      return (
        <svg viewBox="0 0 120 120" className="w-32 h-32 sm:w-40 sm:h-40 drop-shadow-md">
          <circle cx="60" cy="60" r="44" fill={hex} stroke={stroke} strokeWidth="5" />
          <path d="M25 35 Q 60 60 25 85" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="5" strokeLinecap="round" />
          <path d="M95 35 Q 60 60 95 85" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="5" strokeLinecap="round" />
          <circle cx="60" cy="60" r="12" fill="rgba(255,255,255,0.85)" stroke={stroke} strokeWidth="3" />
          <ellipse cx="45" cy="30" rx="10" ry="5" transform="rotate(-25 45 30)" fill="rgba(255,255,255,0.6)" />
        </svg>
      );
    case 'doll':
      return (
        <svg viewBox="0 0 120 120" className="w-32 h-32 sm:w-40 sm:h-40 drop-shadow-md">
          <circle cx="35" cy="40" r="14" fill="#92400E" />
          <circle cx="85" cy="40" r="14" fill="#92400E" />
          <path d="M45 62 L75 62 L92 102 L28 102 Z" fill={hex} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
          <path d="M40 82 L80 82" stroke="rgba(255,255,255,0.6)" strokeWidth="4" strokeLinecap="round" />
          <circle cx="60" cy="42" r="22" fill="#FDE68A" stroke="#D97706" strokeWidth="3" />
          <path d="M38 38 Q 60 15 82 38" fill="#92400E" />
          <circle cx="52" cy="43" r="3" fill="#1E293B" />
          <circle cx="68" cy="43" r="3" fill="#1E293B" />
          <path d="M55 51 Q 60 56 65 51" fill="none" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="45" y1="68" x2="26" y2="80" stroke="#FDE68A" strokeWidth="6" strokeLinecap="round" />
          <line x1="75" y1="68" x2="94" y2="80" stroke="#FDE68A" strokeWidth="6" strokeLinecap="round" />
          <line x1="50" y1="102" x2="50" y2="114" stroke="#FDE68A" strokeWidth="6" strokeLinecap="round" />
          <line x1="70" y1="102" x2="70" y2="114" stroke="#FDE68A" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );
    case 'car':
      return (
        <svg viewBox="0 0 120 120" className="w-32 h-32 sm:w-40 sm:h-40 drop-shadow-md">
          <path d="M32 58 L44 34 L76 34 L88 58 Z" fill={hex} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
          <rect x="16" y="56" width="88" height="28" rx="12" fill={hex} stroke={stroke} strokeWidth="4" />
          <path d="M47 39 L58 39 L58 55 L38 55 Z" fill="#E0F2FE" stroke={stroke} strokeWidth="2" />
          <path d="M62 39 L73 39 L82 55 L62 55 Z" fill="#E0F2FE" stroke={stroke} strokeWidth="2" />
          <circle cx="36" cy="84" r="13" fill="#334155" stroke="#0F172A" strokeWidth="3" />
          <circle cx="36" cy="84" r="5" fill="#CBD5E1" />
          <circle cx="84" cy="84" r="13" fill="#334155" stroke="#0F172A" strokeWidth="3" />
          <circle cx="84" cy="84" r="5" fill="#CBD5E1" />
          <circle cx="98" cy="68" r="4" fill="#FEF08A" />
        </svg>
      );
    case 'kite':
      return (
        <svg viewBox="0 0 120 120" className="w-32 h-32 sm:w-40 sm:h-40 drop-shadow-md">
          <path d="M60 85 Q 45 100 65 108 T 50 118" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <polygon points="48,96 56,93 52,102" fill={hex} />
          <polygon points="64,104 72,101 68,110" fill={hex} />
          <polygon points="60,12 95,48 60,86 25,48" fill={hex} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
          <polygon points="60,12 95,48 60,48" fill="rgba(255,255,255,0.25)" />
          <line x1="60" y1="12" x2="60" y2="86" stroke="rgba(255,255,255,0.8)" strokeWidth="3" />
          <line x1="25" y1="48" x2="95" y2="48" stroke="rgba(255,255,255,0.8)" strokeWidth="3" />
        </svg>
      );
    case 'robot':
    default:
      return (
        <svg viewBox="0 0 120 120" className="w-32 h-32 sm:w-40 sm:h-40 drop-shadow-md">
          <line x1="60" y1="12" x2="60" y2="24" stroke="#64748B" strokeWidth="4" />
          <circle cx="60" cy="10" r="5" fill="#EF4444" />
          <rect x="38" y="24" width="44" height="30" rx="8" fill={hex} stroke={stroke} strokeWidth="4" />
          <circle cx="50" cy="38" r="5" fill="#FEF08A" stroke="#1E293B" strokeWidth="2" />
          <circle cx="70" cy="38" r="5" fill="#FEF08A" stroke="#1E293B" strokeWidth="2" />
          <rect x="48" y="46" width="24" height="4" rx="2" fill="#FFFFFF" />
          <rect x="32" y="58" width="56" height="38" rx="8" fill={hex} stroke={stroke} strokeWidth="4" />
          <rect x="44" y="66" width="32" height="20" rx="4" fill="rgba(255,255,255,0.85)" stroke={stroke} strokeWidth="2" />
          <circle cx="52" cy="76" r="3" fill="#EF4444" />
          <circle cx="60" cy="76" r="3" fill="#22C55E" />
          <circle cx="68" cy="76" r="3" fill="#3B82F6" />
          <path d="M32 66 L18 66 L18 84" fill="none" stroke="#64748B" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M88 66 L102 66 L102 84" fill="none" stroke="#64748B" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="42" y="96" width="12" height="16" rx="3" fill="#475569" />
          <rect x="66" y="96" width="12" height="16" rx="3" fill="#475569" />
        </svg>
      );
  }
};

const TOYS = [
  { id: 'yo-yo', name: 'yo-yo', zh: '溜溜球' },
  { id: 'ball',  name: 'ball',  zh: '球' },
  { id: 'doll',  name: 'doll',  zh: '洋娃娃' },
  { id: 'car',   name: 'car',   zh: '玩具車' },
  { id: 'kite',  name: 'kite',  zh: '風箏' },
  { id: 'robot', name: 'robot', zh: '機器人' }
];

const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

// ==========================================
// 2. 主元件 (可無縫嵌入 maachiiknow 的 Layout 中)
// ==========================================
export default function ColorToyAdventure() {
  const [currentLevel, setCurrentLevel] = useState(0); // 0 = Home, 1..4 = Levels
  const [stars, setStars] = useState(0);
  const [muted, setMuted] = useState(false);
  const [completedLevels, setCompletedLevels] = useState({ 1: false, 2: false, 3: false, 4: false });
  const [modalData, setModalData] = useState(null);

  // Level 1 狀態
  const [lvl1Mode, setLvl1Mode] = useState('explore');
  const [lvl1Learned, setLvl1Learned] = useState(new Set());
  const [lvl1QuizTarget, setLvl1QuizTarget] = useState(null);
  const [lvl1QuizOptions, setLvl1QuizOptions] = useState([]);
  const [lvl1QuizScore, setLvl1QuizScore] = useState(0);
  const [lvl1Feedback, setLvl1Feedback] = useState({ id: null, type: null });

  // Level 2 狀態
  const [lvl2Questions, setLvl2Questions] = useState([]);
  const [lvl2Index, setLvl2Index] = useState(0);
  const [lvl2Options, setLvl2Options] = useState([]);
  const [lvl2Solved, setLvl2Solved] = useState(false);
  const [lvl2WrongId, setLvl2WrongId] = useState(null);

  // Level 3 狀態
  const [lvl3Questions, setLvl3Questions] = useState([]);
  const [lvl3Index, setLvl3Index] = useState(0);
  const [lvl3Selected, setLvl3Selected] = useState([]);
  const [lvl3ResultState, setLvl3ResultState] = useState('idle'); // 'idle' | 'correct' | 'wrong'

  // Level 4 狀態
  const [lvl4Questions, setLvl4Questions] = useState([]);
  const [lvl4Index, setLvl4Index] = useState(0);
  const [lvl4ColorOpts, setLvl4ColorOpts] = useState([]);
  const [lvl4ToyOpts, setLvl4ToyOpts] = useState([]);
  const [lvl4SelectedColor, setLvl4SelectedColor] = useState(null);
  const [lvl4SelectedToy, setLvl4SelectedToy] = useState(null);
  const [lvl4Status, setLvl4Status] = useState('idle'); // 'idle' | 'correct' | 'wrong'

  const audioCtxRef = useRef(null);

  // 原生 Web Audio API 音效合成器 (無需外部套件)
  const playSound = (type) => {
    if (muted) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!audioCtxRef.current) audioCtxRef.current = new AudioContext();
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();

      const playTone = (freq, startTime, duration, wave = 'sine') => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, startTime);
        gain.gain.setValueAtTime(0.15, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(startTime);
        osc.stop(startTime + duration);
      };

      const now = ctx.currentTime;
      if (type === 'click') {
        playTone(523.25, now, 0.08);
      } else if (type === 'correct') {
        playTone(523.25, now, 0.12);
        playTone(659.25, now + 0.09, 0.12);
        playTone(783.99, now + 0.18, 0.25);
      } else if (type === 'wrong') {
        playTone(196.0, now, 0.15, 'triangle');
        playTone(164.81, now + 0.12, 0.25, 'triangle');
      } else if (type === 'win') {
        playTone(523.25, now, 0.12);
        playTone(659.25, now + 0.1, 0.12);
        playTone(783.99, now + 0.2, 0.12);
        playTone(1046.5, now + 0.3, 0.4);
      }
    } catch (e) {
      console.warn('AudioContext error:', e);
    }
  };

      // 英語朗讀功能 (Web Speech API)
  const speak = (text, rate = 0.9) => {
    if (muted) return;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = rate;
      utterance.pitch = 1.1;
      window.speechSynthesis.speak(utterance);
    }
  };

  const toggleMute = () => {
    setMuted((prev) => {
      const next = !prev;
      if (next && 'speechSynthesis' in window) window.speechSynthesis.cancel();
      return next;
    });
  };

  const completeLevel = (lvl, title, desc) => {
    setCompletedLevels((prev) => ({ ...prev, [lvl]: true }));
    playSound('win');
    setModalData({ lvl, title, desc });
  };

  // ==========================================
  // 關卡啟動器
  // ==========================================
  const startLevel = (lvl) => {
    playSound('click');
    setModalData(null);
    setCurrentLevel(lvl);

    if (lvl === 1) {
      setLvl1Mode('explore');
      setLvl1Learned(new Set());
      setLvl1QuizScore(0);
    } else if (lvl === 2) {
      const qs = shuffle(COLORS).slice(0, 6);
      setLvl2Questions(qs);
      setLvl2Index(0);
      setupLevel2Question(qs[0]);
    } else if (lvl === 3) {
      const qs = shuffle(MIX_RECIPES).slice(0, 4);
      setLvl3Questions(qs);
      setLvl3Index(0);
      setLvl3Selected([]);
      setLvl3ResultState('idle');
      const target = COLORS.find((c) => c.id === qs[0].result);
      setTimeout(() => speak(`Make ${target.name}!`), 300);
    } else if (lvl === 4) {
      const shuffledToys = shuffle(TOYS);
      const shuffledColors = shuffle(COLORS);
      const qs = shuffledToys.map((toy, idx) => ({
        toy,
        color: shuffledColors[idx % shuffledColors.length]
      }));
      setLvl4Questions(qs);
      setLvl4Index(0);
      setupLevel4Question(qs[0]);
    }
  };

  // ==========================================
  // Level 1 邏輯
  // ==========================================
  const handleLearnColor = (color) => {
    playSound('click');
    speak(color.name);
    setLvl1Learned((prev) => new Set(prev).add(color.id));
  };

  const startLevel1Quiz = () => {
    playSound('click');
    setLvl1Mode('quiz');
    setLvl1QuizScore(0);
    nextLevel1Question(0);
  };

  const nextLevel1Question = (currentScore) => {
    if (currentScore >= 5) {
      completeLevel(1, 'Color Master! 顏色大師！', '你已經完全認識這 7 種英文顏色了！準備進入第二關學習文法句型吧！');
      return;
    }
    const target = COLORS[Math.floor(Math.random() * COLORS.length)];
    setLvl1QuizTarget(target);
    setLvl1QuizOptions(shuffle(COLORS));
    setLvl1Feedback({ id: null, type: null });
    speak(target.name);
  };

  const handleLvl1Answer = (color) => {
    if (lvl1Feedback.type === 'correct') return;
    if (color.id === lvl1QuizTarget.id) {
      playSound('correct');
      setStars((s) => s + 1);
      const nextScore = lvl1QuizScore + 1;
      setLvl1QuizScore(nextScore);
      setLvl1Feedback({ id: color.id, type: 'correct' });
      setTimeout(() => nextLevel1Question(nextScore), 750);
    } else {
      playSound('wrong');
      setLvl1Feedback({ id: color.id, type: 'wrong' });
      speak(`Try again! ${lvl1QuizTarget.name}`);
      setTimeout(() => setLvl1Feedback({ id: null, type: null }), 450);
    }
  };

  // ==========================================
  // Level 2 邏輯
  // ==========================================
  const setupLevel2Question = (target) => {
    const distractors = shuffle(COLORS.filter((c) => c.id !== target.id)).slice(0, 3);
    setLvl2Options(shuffle([target, ...distractors]));
    setLvl2Solved(false);
    setLvl2WrongId(null);
    setTimeout(() => speak('What color is it?'), 300);
  };

  const handleLvl2Answer = (opt) => {
    if (lvl2Solved) return;
    const target = lvl2Questions[lvl2Index];
    if (opt.id === target.id) {
      playSound('correct');
      setStars((s) => s + 1);
      setLvl2Solved(true);
      speak(`It's ${target.name}.`);
      setTimeout(() => {
        const nextIdx = lvl2Index + 1;
        if (nextIdx >= lvl2Questions.length) {
          completeLevel(2, 'Grammar Star! 文法小達人！', '你已經學會用 "What color is it? It\'s ___." 來回答顏色問題了！');
        } else {
          setLvl2Index(nextIdx);
          setupLevel2Question(lvl2Questions[nextIdx]);
        }
      }, 1500);
    } else {
      playSound('wrong');
      setLvl2WrongId(opt.id);
      speak('What color is it?');
      setTimeout(() => setLvl2WrongId(null), 500);
    }
  };

  // ==========================================
  // Level 3 邏輯
  // ==========================================
  const handleSelectMixColor = (colorObj) => {
    if (lvl3Selected.length >= 2 || lvl3ResultState !== 'idle') return;
    playSound('click');
    speak(colorObj.name);
    const nextSelected = [...lvl3Selected, colorObj];
    setLvl3Selected(nextSelected);

    if (nextSelected.length === 2) {
      setTimeout(() => {
        const recipe = lvl3Questions[lvl3Index];
        const [s1, s2] = nextSelected;
        const isMatch = (s1.id === recipe.c1 && s2.id === recipe.c2) || (s1.id === recipe.c2 && s2.id === recipe.c1);
        const targetColor = COLORS.find((c) => c.id === recipe.result);

        if (isMatch) {
          playSound('correct');
          setStars((s) => s + 2);
          setLvl3ResultState('correct');
          speak(`${s1.name} and ${s2.name} make ${targetColor.name}!`);
          setTimeout(() => {
            const nextIdx = lvl3Index + 1;
            if (nextIdx >= lvl3Questions.length) {
              completeLevel(3, 'Color Wizard! 色彩魔法師！', '你成功調配出各種新顏色了！最後一關要前往好玩的玩具店囉！');
            } else {
              setLvl3Index(nextIdx);
              setLvl3Selected([]);
              setLvl3ResultState('idle');
              const nextTarget = COLORS.find((c) => c.id === lvl3Questions[nextIdx].result);
              speak(`Make ${nextTarget.name}!`);
            }
          }, 2100);
        } else {
          playSound('wrong');
          setLvl3ResultState('wrong');
          speak('Oops! Try again!');
          setTimeout(() => {
            setLvl3Selected([]);
            setLvl3ResultState('idle');
          }, 700);
        }
      }, 400);
    }
  };

  const handleClearMixSlot = (idx) => {
    if (lvl3ResultState !== 'idle' || !lvl3Selected[idx]) return;
    playSound('click');
    setLvl3Selected((prev) => prev.filter((_, i) => i !== idx));
  };

  // ==========================================
  // Level 4 邏輯
  // ==========================================
  const setupLevel4Question = (q) => {
    setLvl4SelectedColor(null);
    setLvl4SelectedToy(null);
    setLvl4Status('idle');
    setLvl4ColorOpts(shuffle([q.color, ...shuffle(COLORS.filter((c) => c.id !== q.color.id)).slice(0, 3)]));
    setLvl4ToyOpts(shuffle([q.toy, ...shuffle(TOYS.filter((t) => t.id !== q.toy.id)).slice(0, 3)]));
    setTimeout(() => speak('What is it? What color is it?'), 300);
  };

  useEffect(() => {
    if (currentLevel !== 4 || !lvl4SelectedColor || !lvl4SelectedToy || lvl4Status !== 'idle') return;

    const q = lvl4Questions[lvl4Index];
    if (!q) return;

    if (lvl4SelectedColor.id === q.color.id && lvl4SelectedToy.id === q.toy.id) {
      playSound('correct');
      setStars((s) => s + 2);
      setLvl4Status('correct');
      speak(`It's a ${q.color.name} ${q.toy.name}.`);
      const timer = setTimeout(() => {
        const nextIdx = lvl4Index + 1;
        if (nextIdx >= lvl4Questions.length) {
          completeLevel(4, 'Super Toy Champion! 玩具英語總冠軍！', '恭喜你通過了所有四個關卡！你已經學會了顏色、文法、混色和玩具英文！');
        } else {
          setLvl4Index(nextIdx);
          setupLevel4Question(lvl4Questions[nextIdx]);
        }
      }, 2000);
      return () => clearTimeout(timer);
    } else {
      playSound('wrong');
      setLvl4Status('wrong');
      speak('Not quite! Check the color and the toy.');
      const timer = setTimeout(() => setLvl4Status('idle'), 500);
      return () => clearTimeout(timer);
    }
  }, [currentLevel, lvl4SelectedColor, lvl4SelectedToy, lvl4Status, lvl4Index, lvl4Questions]);

  // ==========================================
  // 畫面渲染
  // ==========================================
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-sky-50 to-emerald-50 flex flex-col items-center justify-between p-3 sm:p-6 text-slate-800 select-none">
      {/* 自訂關鍵影格動畫 */}
      <style>{`
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-8px); } }
        @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-8px); } 75% { transform: translateX(8px); } }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-shake { animation: shake 0.35s ease-in-out; }
      `}</style>

      {/* 頂部導覽列 */}
      <header className="w-full max-w-4xl bg-white/90 backdrop-blur-md rounded-3xl shadow-md p-3 sm:p-4 mb-4 border-4 border-indigo-100 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => { playSound('click'); setCurrentLevel(0); }}
            className="bg-indigo-500 hover:bg-indigo-600 active:translate-y-0.5 text-white px-3 py-2 rounded-2xl font-bold text-sm sm:text-base shadow transition"
          >
            🏠 <span className="hidden sm:inline">主選單</span>
          </button>
          <h1 className="text-lg sm:text-2xl font-black bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
            Color & Toy Adventure
          </h1>
        </div>

        {/* 關卡切換按鈕 */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {[
            { id: 1, label: 'Lv.1 認識' },
            { id: 2, label: 'Lv.2 文法' },
            { id: 3, label: 'Lv.3 混色' },
            { id: 4, label: 'Lv.4 玩具' }
          ].map((lvl) => (
            <button
              key={lvl.id}
              onClick={() => startLevel(lvl.id)}
              className={`px-2.5 py-1.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
                currentLevel === lvl.id
                  ? 'bg-indigo-500 text-white shadow scale-105'
                  : completedLevels[lvl.id]
                  ? 'bg-emerald-100 text-emerald-700 border border-emerald-300'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
              }`}
            >
              {lvl.label}
            </button>
          ))}
        </div>

        {/* 星星與靜音 */}
        <div className="flex items-center gap-2">
          <div className="bg-amber-100 border-2 border-amber-300 px-3 py-1 rounded-2xl flex items-center gap-1.5 font-black text-amber-600 text-base sm:text-lg">
            <span>⭐</span>
            <span>{stars}</span>
          </div>
          <button
            onClick={toggleMute}
            className="bg-slate-100 hover:bg-slate-200 p-2 rounded-2xl text-lg transition"
            title="開關音效"
          >
            {muted ? '🔇' : '🔊'}
          </button>
        </div>
      </header>

      {/* 主遊戲舞台 */}
      <main className="w-full max-w-4xl flex-1 flex flex-col items-center justify-center my-auto">
        {/* 0. 主選單 */}
        {currentLevel === 0 && (
          <div className="w-full text-center">
            <div className="inline-block bg-white/80 px-5 py-1.5 rounded-full shadow-sm border-2 border-pink-200 text-pink-600 font-bold mb-3 text-sm sm:text-base">
              🌈 MaachiiKnow 英語互動樂園
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-800 mb-3">
              準備好開始冒險了嗎？
            </h2>
            <p className="text-slate-600 text-base sm:text-lg mb-8 max-w-xl mx-auto">
              跟著四個關卡一步步學會 7 種顏色、英文問答句型、魔法混色，最後還要一起逛玩具店喔！
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 max-w-3xl mx-auto">
              <div onClick={() => startLevel(1)} className="cursor-pointer bg-white hover:-translate-y-1 transition-all rounded-3xl p-6 border-4 border-yellow-300 shadow-lg text-left">
                <div className="flex justify-between items-start mb-3">
                  <span className="bg-yellow-400 text-yellow-950 font-black px-3 py-1 rounded-xl text-sm">LEVEL 1</span>
                  <span className="text-3xl">🎨</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-800 mb-1">認識七彩顏色</h3>
                <p className="text-slate-500 text-sm mb-3">學習 yellow, pink, red, green, blue, purple, orange 的發音與辨識。</p>
                <div className="flex gap-1.5">
                  {COLORS.map((c) => (
                    <span key={c.id} className="w-4 h-4 rounded-full shadow-inner" style={{ backgroundColor: c.hex }} />
                  ))}
                </div>
              </div>

              <div onClick={() => startLevel(2)} className="cursor-pointer bg-white hover:-translate-y-1 transition-all rounded-3xl p-6 border-4 border-pink-300 shadow-lg text-left">
                <div className="flex justify-between items-start mb-3">
                  <span className="bg-pink-500 text-white font-black px-3 py-1 rounded-xl text-sm">LEVEL 2</span>
                  <span className="text-3xl">💬</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-800 mb-1">顏色文法問答</h3>
                <p className="text-slate-500 text-sm mb-2">練習重要句型：</p>
                <div className="bg-pink-50 text-pink-700 font-bold px-3 py-1.5 rounded-xl text-xs sm:text-sm">
                  &quot;What color is it?&quot; — &quot;It&apos;s ___.&quot;
                </div>
              </div>

              <div onClick={() => startLevel(3)} className="cursor-pointer bg-white hover:-translate-y-1 transition-all rounded-3xl p-6 border-4 border-purple-300 shadow-lg text-left">
                <div className="flex justify-between items-start mb-3">
                  <span className="bg-purple-500 text-white font-black px-3 py-1 rounded-xl text-sm">LEVEL 3</span>
                  <span className="text-3xl">🧪</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-800 mb-1">魔法顏色混合</h3>
                <p className="text-slate-500 text-sm mb-2">當兩種顏料加在一起會變成什麼顏色呢？</p>
                <div className="flex items-center gap-2 text-sm font-black text-purple-600">
                  <span className="w-5 h-5 rounded-full bg-red-500 inline-block" /> +
                  <span className="w-5 h-5 rounded-full bg-yellow-400 inline-block" /> =
                  <span className="w-5 h-5 rounded-full bg-orange-500 inline-block" /> ?
                </div>
              </div>

              <div onClick={() => startLevel(4)} className="cursor-pointer bg-white hover:-translate-y-1 transition-all rounded-3xl p-6 border-4 border-blue-300 shadow-lg text-left">
                <div className="flex justify-between items-start mb-3">
                  <span className="bg-blue-500 text-white font-black px-3 py-1 rounded-xl text-sm">LEVEL 4</span>
                  <span className="text-3xl">🧸</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-800 mb-1">玩具店大挑戰</h3>
                <p className="text-slate-500 text-sm mb-2">認識 yo-yo, ball, doll, car, kite, robot 並回答：</p>
                <div className="bg-blue-50 text-blue-700 font-bold px-3 py-1.5 rounded-xl text-xs sm:text-sm">
                  &quot;It&apos;s a [color] [toy].&quot;
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 1. 第一關：認識顏色 */}
        {currentLevel === 1 && lvl1Mode === 'explore' && (
          <div className="w-full bg-white/95 rounded-3xl p-5 sm:p-8 shadow-xl border-4 border-yellow-300">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <div>
                <span className="bg-yellow-400 text-yellow-950 font-black px-3 py-1 rounded-xl text-xs sm:text-sm">LEVEL 1 • 認識顏色</span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-800 mt-1">點一點顏色卡片，聽聽看怎麼念！</h2>
              </div>
              <button
                onClick={startLevel1Quiz}
                className="bg-gradient-to-r from-amber-400 to-orange-500 hover:brightness-105 active:translate-y-0.5 text-white font-black px-5 py-3 rounded-2xl text-base sm:text-lg shadow-md flex items-center gap-2 transition"
              >
                <span>🎯 開始小測驗</span>
                <span className="bg-white/30 px-2 py-0.5 rounded-lg text-xs">{lvl1Learned.size}/7</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {COLORS.map((c) => {
                const learned = lvl1Learned.has(c.id);
                return (
                  <div
                    key={c.id}
                    onClick={() => handleLearnColor(c)}
                    style={{ backgroundColor: c.hex, borderColor: c.border }}
                    className="cursor-pointer hover:-translate-y-1 active:translate-y-0.5 transition-all rounded-3xl p-5 sm:p-6 border-b-8 flex flex-col items-center justify-center text-center relative shadow-md"
                  >
                    {learned && (
                      <span className="absolute top-2.5 right-2.5 bg-white text-emerald-600 rounded-full w-6 h-6 flex items-center justify-center text-xs font-black shadow">
                        ✓
                      </span>
                    )}
                    <div className="bg-white/90 w-12 h-12 rounded-full flex items-center justify-center text-2xl mb-3 shadow-inner">
                      🔊
                    </div>
                    <span className={`text-2xl sm:text-3xl font-black tracking-wide ${c.textDark ? 'text-slate-900' : 'text-white drop-shadow'}`}>
                      {c.name}
                    </span>
                    <span className={`text-xs sm:text-sm font-bold mt-1 px-2.5 py-0.5 rounded-full ${c.textDark ? 'bg-black/10 text-slate-800' : 'bg-black/20 text-white'}`}>
                      {c.zh}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {currentLevel === 1 && lvl1Mode === 'quiz' && lvl1QuizTarget && (
          <div className="w-full max-w-2xl bg-white/95 rounded-3xl p-6 sm:p-8 shadow-xl border-4 border-amber-300 text-center">
            <div className="flex justify-between items-center mb-4">
              <button onClick={() => setLvl1Mode('explore')} className="text-slate-400 hover:text-slate-600 font-bold text-sm">
                ⬅️ 返回顏色卡
              </button>
              <span className="bg-amber-100 text-amber-800 font-black px-3 py-1 rounded-full text-sm">
                進度：{lvl1QuizScore} / 5 題
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-slate-600 mb-3">聽聲音，選出正確的顏色！</h2>
            <button
              onClick={() => speak(lvl1QuizTarget.name)}
              className="bg-indigo-500 hover:bg-indigo-600 active:translate-y-0.5 text-white px-8 py-4 rounded-3xl text-3xl sm:text-4xl font-black mb-8 inline-flex items-center gap-3 shadow-lg transition"
            >
              <span>🔊</span>
              <span>{lvl1QuizTarget.name}</span>
            </button>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {lvl1QuizOptions.map((c) => (
                <button
                  key={c.id}
                  onClick={() => handleLvl1Answer(c)}
                  style={{ backgroundColor: c.hex, borderColor: c.border }}
                  className={`h-24 sm:h-28 rounded-2xl border-b-8 flex items-center justify-center shadow-md transition-transform hover:-translate-y-1 ${
                    lvl1Feedback.id === c.id && lvl1Feedback.type === 'wrong' ? 'animate-shake' : ''
                  }`}
                >
                  {lvl1Feedback.id === c.id && lvl1Feedback.type === 'correct' && (
                    <span className="text-4xl bg-white rounded-full p-2">⭕</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 2. 第二關：文法問答 */}
        {currentLevel === 2 && lvl2Questions[lvl2Index] && (
          <div className="w-full max-w-2xl bg-white/95 rounded-3xl p-6 sm:p-8 shadow-xl border-4 border-pink-300 text-center">
            <div className="flex justify-between items-center mb-4">
              <span className="bg-pink-500 text-white font-black px-3 py-1 rounded-xl text-xs sm:text-sm">LEVEL 2 • 英文文法問答</span>
              <span className="bg-pink-100 text-pink-700 font-black px-3 py-1 rounded-full text-sm">
                第 {lvl2Index + 1} / {lvl2Questions.length} 題
              </span>
            </div>

            <div
              onClick={() => speak('What color is it?')}
              className="cursor-pointer bg-indigo-50 hover:bg-indigo-100 border-2 border-indigo-200 rounded-2xl p-3 sm:p-4 mb-6 inline-flex items-center gap-3 transition"
            >
              <span className="text-2xl">🗣️</span>
              <span className="text-xl sm:text-3xl font-black text-indigo-700">What color is it?</span>
              <span className="text-lg">🔊</span>
            </div>

            <div className="flex justify-center mb-6">
              <div
                className="w-36 h-36 sm:w-44 sm:h-44 rounded-full shadow-xl border-8 border-white animate-float flex items-center justify-center"
                style={{ backgroundColor: lvl2Questions[lvl2Index].hex }}
              >
                <span className="text-5xl opacity-30">🎨</span>
              </div>
            </div>

            <div className="bg-amber-50 border-4 border-dashed border-amber-300 rounded-2xl p-4 mb-6">
              <p className="text-2xl sm:text-4xl font-black text-slate-800">
                It&apos;s{' '}
                <span
                  className="inline-block min-w-[130px] border-b-4 border-pink-500 px-2"
                  style={{
                    color: lvl2Solved
                      ? lvl2Questions[lvl2Index].hex === '#FACC15'
                        ? '#CA8A04'
                        : lvl2Questions[lvl2Index].hex
                      : '#DB2777'
                  }}
                >
                  {lvl2Solved ? lvl2Questions[lvl2Index].name : '______'}
                </span>{' '}
                .
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {lvl2Options.map((opt) => {
                const isCorrectBtn = lvl2Solved && opt.id === lvl2Questions[lvl2Index].id;
                const isWrongBtn = lvl2WrongId === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => handleLvl2Answer(opt)}
                    className={`border-4 font-black py-3.5 px-4 rounded-2xl text-xl sm:text-2xl shadow transition-all ${
                      isCorrectBtn
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                        : isWrongBtn
                        ? 'animate-shake border-red-400 bg-red-50 text-red-700'
                        : 'bg-white hover:bg-pink-50 border-slate-200 text-slate-800'
                    }`}
                  >
                    {opt.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. 第三關：混合顏色 */}
        {currentLevel === 3 && lvl3Questions[lvl3Index] && (() => {
          const recipe = lvl3Questions[lvl3Index];
          const targetColor = COLORS.find((c) => c.id === recipe.result);
          const primaryColors = COLORS.filter((c) => ['red', 'yellow', 'blue'].includes(c.id));

          return (
            <div className="w-full max-w-2xl bg-white/95 rounded-3xl p-6 sm:p-8 shadow-xl border-4 border-purple-300 text-center">
              <div className="flex justify-between items-center mb-4">
                <span className="bg-purple-500 text-white font-black px-3 py-1 rounded-xl text-xs sm:text-sm">LEVEL 3 • 魔法混色實驗室</span>
                <span className="bg-purple-100 text-purple-700 font-black px-3 py-1 rounded-full text-sm">
                  第 {lvl3Index + 1} / {lvl3Questions.length} 題
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-slate-700 mb-2">
                請調配出{' '}
                <span
                  onClick={() => speak(targetColor.name)}
                  className="cursor-pointer underline decoration-wavy font-black text-2xl sm:text-3xl px-2"
                  style={{ color: targetColor.hex === '#FACC15' ? '#CA8A04' : targetColor.hex }}
                >
                  {targetColor.name} ({targetColor.zh}) 🔊
                </span>{' '}
                !
              </h2>
              <p className="text-slate-500 text-sm mb-6">點擊下方兩個基礎顏色，放進算式裡混合吧！</p>

              <div className="flex items-center justify-center gap-2 sm:gap-4 mb-8 bg-slate-50 p-4 sm:p-6 rounded-3xl border-2 border-slate-200">
                {[0, 1].map((slotIdx) => {
                  const selected = lvl3Selected[slotIdx];
                  return (
                    <React.Fragment key={slotIdx}>
                      {slotIdx === 1 && <span className="text-3xl sm:text-4xl font-black text-slate-400">+</span>}
                      <div
                        onClick={() => handleClearMixSlot(slotIdx)}
                        style={
                          selected
                            ? { backgroundColor: selected.hex, borderColor: selected.border, borderStyle: 'solid' }
                            : {}
                        }
                        className={`cursor-pointer w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 flex items-center justify-center font-black text-sm sm:text-base transition-all ${
                          selected
                            ? selected.textDark
                              ? 'text-slate-900 shadow-md'
                              : 'text-white shadow-md'
                            : 'border-dashed border-slate-300 bg-white text-slate-400'
                        }`}
                      >
                        {selected ? selected.name : `顏色 ${slotIdx + 1}`}
                      </div>
                    </React.Fragment>
                  );
                })}

                <span className="text-3xl sm:text-4xl font-black text-slate-400">=</span>

                <div
                  style={{ backgroundColor: targetColor.hex }}
                  className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-white shadow-lg flex flex-col items-center justify-center text-white font-black transition-all ${
                    lvl3ResultState === 'correct'
                      ? 'scale-110 ring-8 ring-amber-300'
                      : lvl3ResultState === 'wrong'
                      ? 'animate-shake'
                      : ''
                  }`}
                >
                  <span className="text-2xl sm:text-3xl drop-shadow">{lvl3ResultState === 'correct' ? '✨' : '?'}</span>
                  <span className="text-xs sm:text-sm drop-shadow">{targetColor.name}</span>
                </div>
              </div>

              <div className="flex justify-center gap-4 sm:gap-6">
                {primaryColors.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => handleSelectMixColor(c)}
                    style={{ backgroundColor: c.hex, borderColor: c.border }}
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl border-b-8 flex flex-col items-center justify-center font-black shadow-lg hover:-translate-y-1 active:translate-y-0.5 transition"
                  >
                    <span className={`text-xl sm:text-2xl ${c.textDark ? 'text-slate-900' : 'text-white drop-shadow'}`}>{c.name}</span>
                    <span className={`text-xs ${c.textDark ? 'text-slate-700' : 'text-white/90'}`}>{c.zh}</span>
                  </button>
                ))}
              </div>
            </div>
          );
        })()}

        {/* 4. 第四關：玩具與顏色問答 */}
        {currentLevel === 4 && lvl4Questions[lvl4Index] && (() => {
          const q = lvl4Questions[lvl4Index];
          return (
            <div
              className={`w-full max-w-3xl bg-white/95 rounded-3xl p-5 sm:p-8 shadow-xl border-4 border-blue-300 text-center ${
                lvl4Status === 'wrong' ? 'animate-shake' : ''
              }`}
            >
              <div className="flex justify-between items-center mb-3">
                <span className="bg-blue-500 text-white font-black px-3 py-1 rounded-xl text-xs sm:text-sm">LEVEL 4 • 玩具與顏色大問答</span>
                <span className="bg-blue-100 text-blue-700 font-black px-3 py-1 rounded-full text-sm">
                  第 {lvl4Index + 1} / {lvl4Questions.length} 題
                </span>
              </div>

              <div
                onClick={() => speak('What is it? What color is it?')}
                className="cursor-pointer bg-blue-50 hover:bg-blue-100 border-2 border-blue-200 rounded-2xl px-4 py-2 mb-4 inline-flex items-center gap-2 transition"
              >
                <span className="text-xl">🗣️</span>
                <span className="text-lg sm:text-2xl font-black text-blue-800">What is it? & What color is it?</span>
                <span>🔊</span>
              </div>

              <div className="flex flex-col items-center justify-center my-2">
                <div className="bg-gradient-to-b from-slate-50 to-slate-100 p-4 rounded-3xl border-4 border-slate-200 shadow-inner animate-float">
                  <ToyIllustration toyId={q.toy.id} hex={q.color.hex} stroke={q.color.border} />
                </div>
              </div>

              <div className="bg-amber-50 border-4 border-dashed border-amber-300 rounded-2xl p-3 sm:p-4 my-4">
                <p className="text-2xl sm:text-4xl font-black text-slate-800 flex flex-wrap items-center justify-center gap-2">
                  <span>It&apos;s a</span>
                  <span
                    className="inline-block min-w-[110px] border-b-4 border-pink-500 px-2 bg-white rounded-t-lg"
                    style={{
                      color: lvl4SelectedColor
                        ? lvl4SelectedColor.hex === '#FACC15'
                          ? '#CA8A04'
                          : lvl4SelectedColor.hex
                        : '#DB2777'
                    }}
                  >
                    {lvl4SelectedColor ? lvl4SelectedColor.name : '? color'}
                  </span>
                  <span className="inline-block min-w-[110px] border-b-4 border-blue-500 text-blue-600 px-2 bg-white rounded-t-lg">
                    {lvl4SelectedToy ? lvl4SelectedToy.name : '? toy'}
                  </span>
                  <span>.</span>
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left mt-4">
                {/* 選擇顏色 */}
                <div className="bg-pink-50/70 p-3 sm:p-4 rounded-2xl border-2 border-pink-200">
                  <div className="text-xs font-black text-pink-600 uppercase tracking-wider mb-2 text-center">1. 選擇顏色 (Color)</div>
                  <div className="grid grid-cols-2 gap-2">
                    {lvl4ColorOpts.map((c) => {
                      const active = lvl4SelectedColor?.id === c.id;
                      return (
                        <button
                          key={c.id}
                          disabled={lvl4Status === 'correct'}
                          onClick={() => {
                            playSound('click');
                            speak(c.name);
                            setLvl4SelectedColor(c);
                          }}
                          className={`border-2 py-2.5 px-3 rounded-xl font-black text-base sm:text-lg text-slate-700 flex items-center justify-center gap-2 shadow-sm transition ${
                            active ? 'ring-4 ring-pink-400 bg-pink-100 border-pink-400' : 'bg-white border-slate-200 hover:bg-pink-50'
                          }`}
                        >
                          <span className="w-4 h-4 rounded-full inline-block border border-black/20" style={{ backgroundColor: c.hex }} />
                          <span>{c.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 選擇玩具 */}
                <div className="bg-blue-50/70 p-3 sm:p-4 rounded-2xl border-2 border-blue-200">
                  <div className="text-xs font-black text-blue-600 uppercase tracking-wider mb-2 text-center">2. 選擇玩具 (Toy)</div>
                  <div className="grid grid-cols-2 gap-2">
                    {lvl4ToyOpts.map((t) => {
                      const active = lvl4SelectedToy?.id === t.id;
                      return (
                        <button
                          key={t.id}
                          disabled={lvl4Status === 'correct'}
                          onClick={() => {
                            playSound('click');
                            speak(t.name);
                            setLvl4SelectedToy(t);
                          }}
                          className={`border-2 py-2.5 px-3 rounded-xl font-black text-base sm:text-lg text-slate-700 flex items-center justify-center gap-1 shadow-sm transition ${
                            active ? 'ring-4 ring-blue-400 bg-blue-100 border-blue-400' : 'bg-white border-slate-200 hover:bg-blue-50'
                          }`}
                        >
                          <span>{t.name}</span>
                          <span className="text-xs text-slate-400 font-normal">({t.zh})</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          );
        })()}
      </main>

      <footer className="w-full max-w-4xl text-center text-slate-400 text-xs sm:text-sm mt-4">
        點擊喇叭圖示 🔊 或單字卡片可以聽取道地英語發音喔！
      </footer>

      {/* 過關慶祝彈窗 */}
      {modalData && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full text-center border-8 border-amber-300 shadow-2xl">
            <div className="text-6xl sm:text-7xl mb-4 animate-bounce">🏆</div>
            <h2 className="text-2xl sm:text-3xl font-black text-indigo-600 mb-2">{modalData.title}</h2>
            <p className="text-slate-600 text-base sm:text-lg mb-6 font-medium">{modalData.desc}</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => { setModalData(null); setCurrentLevel(0); }}
                className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold py-3 px-6 rounded-2xl text-lg transition"
              >
                回主選單
              </button>
              {modalData.lvl < 4 && (
                <button
                  onClick={() => startLevel(modalData.lvl + 1)}
                  className="bg-gradient-to-r from-green-400 to-emerald-500 text-white font-bold py-3 px-6 rounded-2xl text-lg shadow-md transition"
                >
                  下一關 ➡️
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}