import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Volume2, Sparkles, Trophy, ArrowLeft, RotateCcw, CheckCircle2, HelpCircle, FlaskConical, Delete } from 'lucide-react';

const COLORS = [
  { id: 'yellow', name: 'yellow', zh: '黃色', hex: '#FACC15', textDark: true, border: '#EAB308' },
  { id: 'pink', name: 'pink', zh: '粉紅色', hex: '#F472B6', textDark: false, border: '#EC4899' },
  { id: 'red', name: 'red', zh: '紅色', hex: '#EF4444', textDark: false, border: '#DC2626' },
  { id: 'green', name: 'green', zh: '綠色', hex: '#22C55E', textDark: false, border: '#16A34A' },
  { id: 'blue', name: 'blue', zh: '藍色', hex: '#3B82F6', textDark: false, border: '#2563EB' },
  { id: 'purple', name: 'purple', zh: '紫色', hex: '#A855F7', textDark: false, border: '#9333EA' },
  { id: 'orange', name: 'orange', zh: '橙色', hex: '#F97316', textDark: false, border: '#EA580C' },
];

const PRIMARY_COLORS = [
  { id: 'red', name: 'red', zh: '紅色', hex: '#EF4444' },
  { id: 'yellow', name: 'yellow', zh: '黃色', hex: '#FACC15' },
  { id: 'blue', name: 'blue', zh: '藍色', hex: '#3B82F6' },
];

const MIX_RECIPES = [
  { pair: ['red', 'yellow'], result: 'orange', zh: '橙色', hex: '#F97316' },
  { pair: ['yellow', 'blue'], result: 'green', zh: '綠色', hex: '#22C55E' },
  { pair: ['red', 'blue'], result: 'purple', zh: '紫色', hex: '#A855F7' },
];

const TOYS = [
  { id: 'yo-yo', name: 'yo-yo', zh: '溜溜球' },
  { id: 'ball', name: 'ball', zh: '球' },
  { id: 'doll', name: 'doll', zh: '洋娃娃' },
  { id: 'car', name: 'car', zh: '汽車' },
  { id: 'kite', name: 'kite', zh: '風箏' },
  { id: 'robot', name: 'robot', zh: '機器人' },
];

const shuffleArray = (arr) => {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

// 動態著色玩具 SVG 元件
const ToyIllustration = ({ toyId, colorHex }) => {
  const fill = colorHex || '#3B82F6';
  switch (toyId) {
    case 'yo-yo':
      return (
        <svg viewBox="0 0 120 120" className="w-36 h-36 mx-auto drop-shadow-md">
          <path d="M60 12 Q85 28 70 48" fill="none" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
          <circle cx="60" cy="12" r="5" fill="none" stroke="#94A3B8" strokeWidth="3" />
          <circle cx="60" cy="72" r="36" fill={fill} stroke="#1E293B" strokeWidth="4" />
          <circle cx="60" cy="72" r="22" fill="#FFFFFF" fillOpacity="0.35" />
          <circle cx="60" cy="72" r="9" fill="#1E293B" />
        </svg>
      );
    case 'ball':
      return (
        <svg viewBox="0 0 120 120" className="w-36 h-36 mx-auto drop-shadow-md">
          <circle cx="60" cy="60" r="44" fill={fill} stroke="#1E293B" strokeWidth="4" />
          <path d="M24 36 Q60 60 24 84" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeOpacity="0.75" />
          <path d="M96 36 Q60 60 96 84" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeOpacity="0.75" />
          <circle cx="44" cy="36" r="6" fill="#FFFFFF" fillOpacity="0.5" />
        </svg>
      );
    case 'doll':
      return (
        <svg viewBox="0 0 120 120" className="w-36 h-36 mx-auto drop-shadow-md">
          <circle cx="34" cy="40" r="12" fill="#92400E" />
          <circle cx="86" cy="40" r="12" fill="#92400E" />
          <path d="M42 64 L78 64 L92 104 L28 104 Z" fill={fill} stroke="#1E293B" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="60" cy="44" r="22" fill="#FDE68A" stroke="#1E293B" strokeWidth="4" />
          <circle cx="53" cy="42" r="2.5" fill="#1E293B" />
          <circle cx="67" cy="42" r="2.5" fill="#1E293B" />
          <path d="M54 51 Q60 57 66 51" fill="none" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="46" y="104" width="8" height="10" rx="3" fill="#FDE68A" stroke="#1E293B" strokeWidth="3" />
          <rect x="66" y="104" width="8" height="10" rx="3" fill="#FDE68A" stroke="#1E293B" strokeWidth="3" />
        </svg>
      );
    case 'car':
      return (
        <svg viewBox="0 0 120 120" className="w-36 h-36 mx-auto drop-shadow-md">
          <path d="M30 62 L42 38 L78 38 L90 62 Z" fill={fill} stroke="#1E293B" strokeWidth="4" strokeLinejoin="round" />
          <rect x="16" y="60" width="88" height="26" rx="10" fill={fill} stroke="#1E293B" strokeWidth="4" />
          <polygon points="45,42 58,42 58,58 35,58" fill="#E0F2FE" />
          <polygon points="62,42 75,42 85,58 62,58" fill="#E0F2FE" />
          <circle cx="36" cy="88" r="12" fill="#1E293B" />
          <circle cx="36" cy="88" r="5" fill="#CBD5E1" />
          <circle cx="84" cy="88" r="12" fill="#1E293B" />
          <circle cx="84" cy="88" r="5" fill="#CBD5E1" />
        </svg>
      );
    case 'kite':
      return (
        <svg viewBox="0 0 120 120" className="w-36 h-36 mx-auto drop-shadow-md">
          <polygon points="60,14 96,50 60,92 24,50" fill={fill} stroke="#1E293B" strokeWidth="4" strokeLinejoin="round" />
          <line x1="60" y1="14" x2="60" y2="92" stroke="#1E293B" strokeWidth="2.5" />
          <line x1="24" y1="50" x2="96" y2="50" stroke="#1E293B" strokeWidth="2.5" />
          <path d="M60 92 Q48 104 64 112" fill="none" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'robot':
    default:
      return (
        <svg viewBox="0 0 120 120" className="w-36 h-36 mx-auto drop-shadow-md">
          <line x1="60" y1="10" x2="60" y2="24" stroke="#1E293B" strokeWidth="4" />
          <circle cx="60" cy="10" r="5" fill="#EF4444" />
          <rect x="38" y="24" width="44" height="32" rx="8" fill={fill} stroke="#1E293B" strokeWidth="4" />
          <circle cx="50" cy="38" r="4.5" fill="#FEF08A" />
          <circle cx="70" cy="38" r="4.5" fill="#FEF08A" />
          <rect x="48" y="47" width="24" height="4" rx="2" fill="#1E293B" />
          <rect x="32" y="60" width="56" height="36" rx="8" fill={fill} stroke="#1E293B" strokeWidth="4" />
          <rect x="44" y="68" width="32" height="18" rx="4" fill="#FFFFFF" fillOpacity="0.4" />
          <rect x="18" y="64" width="10" height="24" rx="5" fill="#94A3B8" stroke="#1E293B" strokeWidth="3" />
          <rect x="92" y="64" width="10" height="24" rx="5" fill="#94A3B8" stroke="#1E293B" strokeWidth="3" />
          <rect x="42" y="96" width="12" height="14" rx="3" fill="#64748B" stroke="#1E293B" strokeWidth="3" />
          <rect x="66" y="96" width="12" height="14" rx="3" fill="#64748B" stroke="#1E293B" strokeWidth="3" />
        </svg>
      );
  }
};

export default function ColorToyAdventure() {
  const [activeLevel, setActiveLevel] = useState(1);
  const [completedLevels, setCompletedLevels] = useState([]);
  const [score, setScore] = useState(0);

  // Web Audio API 音效
  const playSound = useCallback((type) => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      const now = ctx.currentTime;
      if (type === 'pop') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
        osc.start(now);
        osc.stop(now + 0.12);
      } else if (type === 'success') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.1);
        osc.frequency.setValueAtTime(783.99, now + 0.2);
        gain.gain.setValueAtTime(0.25, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
        osc.start(now);
        osc.stop(now + 0.4);
      } else if (type === 'error') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.linearRampToValueAtTime(160, now + 0.25);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
      }
    } catch {
      // 忽略瀏覽器音訊限制錯誤
    }
  }, []);

  // 英語語音朗讀
  const speak = useCallback((text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      utterance.pitch = 1.1;
      window.speechSynthesis.speak(utterance);
    }
  }, []);

  const completeLevel = useCallback((lvl) => {
    playSound('success');
    setCompletedLevels((prev) => (prev.includes(lvl) ? prev : [...prev, lvl]));
  }, [playSound]);

  // ================= 第一關狀態：認識顏色 + 聽音辨色 & 拼字測驗 =================
  const [learnedColors, setLearnedColors] = useState([]);
  const [lvl1Mode, setLvl1Mode] = useState('learn'); // 'learn' | 'quiz' | 'done'
  const [lvl1QuizList, setLvl1QuizList] = useState([]);
  const [lvl1QuizIdx, setLvl1QuizIdx] = useState(0);
  const [lvl1Feedback, setLvl1Feedback] = useState(null);
  const [lvl1Locked, setLvl1Locked] = useState(false);

  // 第一關拼字題狀態
  const [spellPool, setSpellPool] = useState([]); // [{ id, char, used }]
  const [spellSelected, setSpellSelected] = useState([]); // [{ id, char }]

  const handleLearnColor = (colorObj) => {
    playSound('pop');
    speak(colorObj.name);
    if (!learnedColors.includes(colorObj.id)) {
      setLearnedColors((prev) => [...prev, colorObj.id]);
      setScore((s) => s + 10);
    }
  };

  const prepareSpellTiles = useCallback((word) => {
    const letters = word.split('').map((char, idx) => ({
      id: `${idx}-${char}-${Math.random()}`,
      char,
      used: false,
    }));
    setSpellPool(shuffleArray(letters));
    setSpellSelected([]);
  }, []);

  const startLvl1Quiz = () => {
    const shuffled = shuffleArray(COLORS);
    // 前 4 題聽音辨色，後 3 題看色拼字
    const questions = shuffled.map((colorObj, idx) => ({
      color: colorObj,
      type: idx < 4 ? 'listen' : 'spell',
    }));
    setLvl1QuizList(questions);
    setLvl1QuizIdx(0);
    setLvl1Feedback(null);
    setLvl1Locked(false);
    setLvl1Mode('quiz');
    speak(questions[0].color.name);
  };

  const advanceLvl1Question = useCallback((nextIdx, list) => {
    if (nextIdx < list.length) {
      setLvl1QuizIdx(nextIdx);
      setLvl1Feedback(null);
      setLvl1Locked(false);
      const nextQ = list[nextIdx];
      if (nextQ.type === 'spell') {
        prepareSpellTiles(nextQ.color.name);
      }
      speak(nextQ.color.name);
    } else {
      setLvl1Mode('done');
      completeLevel(1);
    }
  }, [prepareSpellTiles, speak, completeLevel]);

  const handleLvl1ListenAnswer = (selectedColor) => {
    if (lvl1Locked) return;
    const target = lvl1QuizList[lvl1QuizIdx].color;
    if (selectedColor.id === target.id) {
      setLvl1Locked(true);
      playSound('success');
      setLvl1Feedback('correct');
      setScore((s) => s + 20);
      setTimeout(() => {
        advanceLvl1Question(lvl1QuizIdx + 1, lvl1QuizList);
      }, 950);
    } else {
      playSound('error');
      setLvl1Feedback('wrong');
      speak(`Try again! Find ${target.name}`);
    }
  };

  const handlePickSpellTile = (tile) => {
    if (lvl1Locked || tile.used) return;
    playSound('pop');
    const targetWord = lvl1QuizList[lvl1QuizIdx].color.name;

    const updatedPool = spellPool.map((t) => (t.id === tile.id ? { ...t, used: true } : t));
    const updatedSelected = [...spellSelected, { id: tile.id, char: tile.char }];

    setSpellPool(updatedPool);
    setSpellSelected(updatedSelected);

    // 字母數量集滿時自動檢查拼字
    if (updatedSelected.length === targetWord.length) {
      const attempt = updatedSelected.map((t) => t.char).join('');
      if (attempt === targetWord) {
        setLvl1Locked(true);
        playSound('success');
        setLvl1Feedback('correct');
        setScore((s) => s + 30);
        speak(`Great job! ${targetWord}!`);
        setTimeout(() => {
          advanceLvl1Question(lvl1QuizIdx + 1, lvl1QuizList);
        }, 1200);
      } else {
        playSound('error');
        setLvl1Feedback('wrong');
        speak('Oops, try spelling it again!');
        setTimeout(() => {
          setSpellPool((prev) => prev.map((t) => ({ ...t, used: false })));
          setSpellSelected([]);
          setLvl1Feedback(null);
        }, 850);
      }
    }
  };

  const handleRemoveSpellTile = (indexInSelected) => {
    if (lvl1Locked) return;
    playSound('pop');
    const removed = spellSelected[indexInSelected];
    setSpellSelected((prev) => prev.filter((_, i) => i !== indexInSelected));
    setSpellPool((prev) => prev.map((t) => (t.id === removed.id ? { ...t, used: false } : t)));
    setLvl1Feedback(null);
  };

  const handleClearSpell = () => {
    if (lvl1Locked) return;
    playSound('pop');
    setSpellPool((prev) => prev.map((t) => ({ ...t, used: false })));
    setSpellSelected([]);
    setLvl1Feedback(null);
  };

  // ================= 第二關狀態：What color is it? It's ___. =================
  const [lvl2Questions] = useState(() => shuffleArray(COLORS).slice(0, 5));
  const [lvl2Idx, setLvl2Idx] = useState(0);
  const [lvl2Selected, setLvl2Selected] = useState(null);
  const [lvl2Done, setLvl2Done] = useState(false);

  const handleLvl2Choice = (colorObj) => {
    if (lvl2Selected && lvl2Selected.id === lvl2Questions[lvl2Idx].id) return;
    const target = lvl2Questions[lvl2Idx];
    setLvl2Selected(colorObj);
    if (colorObj.id === target.id) {
      playSound('success');
      speak(`It's ${target.name}.`);
      setScore((s) => s + 25);
      setTimeout(() => {
        if (lvl2Idx + 1 < lvl2Questions.length) {
          setLvl2Idx((i) => i + 1);
          setLvl2Selected(null);
        } else {
          setLvl2Done(true);
          completeLevel(2);
        }
      }, 1400);
    } else {
      playSound('error');
      speak('What color is it? Try again!');
    }
  };

  // ================= 第三關狀態：混合顏色 =================
  const [slotA, setSlotA] = useState(null);
  const [slotB, setSlotB] = useState(null);
  const [mixResult, setMixResult] = useState(null);
  const [discoveredMixes, setDiscoveredMixes] = useState([]);

  const handleSelectPrimary = (colorObj) => {
    playSound('pop');
    speak(colorObj.name);
    if (!slotA) {
      setSlotA(colorObj);
      setMixResult(null);
    } else if (!slotB) {
      setSlotB(colorObj);
      if (slotA.id === colorObj.id) {
        setMixResult({ name: colorObj.name, zh: colorObj.zh, hex: colorObj.hex, same: true });
        speak(`${colorObj.name} and ${colorObj.name} still make ${colorObj.name}!`);
      } else {
        const found = MIX_RECIPES.find(
          (r) => r.pair.includes(slotA.id) && r.pair.includes(colorObj.id)
        );
        if (found) {
          setMixResult({ name: found.result, zh: found.zh, hex: found.hex, same: false });
          playSound('success');
          speak(`${slotA.name} and ${colorObj.name} make ${found.result}!`);
          if (!discoveredMixes.includes(found.result)) {
            const nextDiscovered = [...discoveredMixes, found.result];
            setDiscoveredMixes(nextDiscovered);
            setScore((s) => s + 30);
            if (nextDiscovered.length === 3) {
              completeLevel(3);
            }
          }
        }
      }
    } else {
      setSlotA(colorObj);
      setSlotB(null);
      setMixResult(null);
    }
  };

  const resetMixer = () => {
    setSlotA(null);
    setSlotB(null);
    setMixResult(null);
  };

  // ================= 第四關狀態：顏色與玩具問答（預先建立完整題庫避免卡關） =================
  const buildLvl4Questions = useCallback(() => {
    const shuffledToys = shuffleArray(TOYS);
    const shuffledColors = shuffleArray(COLORS);

    return shuffledToys.map((toy, idx) => {
      const targetColor = shuffledColors[idx % shuffledColors.length];
      const otherColors = shuffleArray(COLORS.filter((c) => c.id !== targetColor.id)).slice(0, 2);
      const otherToys = shuffleArray(TOYS.filter((t) => t.id !== toy.id)).slice(0, 2);

      return {
        id: `${targetColor.id}-${toy.id}-${idx}`,
        toy,
        color: targetColor,
        colorChoices: shuffleArray([targetColor, ...otherColors]),
        toyChoices: shuffleArray([toy, ...otherToys]),
      };
    });
  }, []);

  const [lvl4Questions, setLvl4Questions] = useState(() => buildLvl4Questions());
  const [lvl4Index, setLvl4Index] = useState(0);
  const [pickedColor, setPickedColor] = useState(null);
  const [pickedToy, setPickedToy] = useState(null);
  const [lvl4Transitioning, setLvl4Transitioning] = useState(false);
  const [lvl4Done, setLvl4Done] = useState(false);

  const currentLvl4 = lvl4Questions[lvl4Index];

  const handleLvl4PickColor = (c) => {
    if (lvl4Transitioning) return;
    playSound('pop');
    speak(c.name);
    setPickedColor(c);
  };

  const handleLvl4PickToy = (t) => {
    if (lvl4Transitioning) return;
    playSound('pop');
    speak(t.name);
    setPickedToy(t);
  };

  // 檢查第四關當題是否答對，並順暢推進下一題
  useEffect(() => {
    if (!currentLvl4 || !pickedColor || !pickedToy || lvl4Transitioning) return;

    const isColorRight = pickedColor.id === currentLvl4.color.id;
    const isToyRight = pickedToy.id === currentLvl4.toy.id;

    if (isColorRight && isToyRight) {
      setLvl4Transitioning(true);
      playSound('success');
      speak(`It's a ${currentLvl4.color.name} ${currentLvl4.toy.name}!`);
      setScore((s) => s + 35);

      const timer = setTimeout(() => {
        if (lvl4Index + 1 < lvl4Questions.length) {
          setLvl4Index((prev) => prev + 1);
          setPickedColor(null);
          setPickedToy(null);
          setLvl4Transitioning(false);
        } else {
          setLvl4Done(true);
          setLvl4Transitioning(false);
          completeLevel(4);
        }
      }, 1500);

      return () => clearTimeout(timer);
    } else {
      playSound('error');
    }
  }, [pickedColor, pickedToy, currentLvl4, lvl4Index, lvl4Questions.length, lvl4Transitioning, playSound, speak, completeLevel]);

  const restartLvl4 = () => {
    setLvl4Questions(buildLvl4Questions());
    setLvl4Index(0);
    setPickedColor(null);
    setPickedToy(null);
    setLvl4Transitioning(false);
    setLvl4Done(false);
  };

  const activeLvl1Q = lvl1QuizList[lvl1QuizIdx];

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50/40 to-sky-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* 頂部導覽列 */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-white hover:bg-gray-100 text-gray-700 font-bold px-4 py-2.5 rounded-2xl shadow-sm border border-gray-200 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <div className="flex items-center gap-3 bg-white px-5 py-2.5 rounded-2xl shadow-sm border border-amber-200">
            <Trophy className="w-5 h-5 text-amber-500" />
            <span className="font-black text-gray-800">Score: {score}</span>
            <span className="text-xs font-bold bg-amber-100 text-amber-700 px-2.5 py-0.5 rounded-full">
              {completedLevels.length} / 4 Stages
            </span>
          </div>
        </div>

        {/* 遊戲主標題 */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight mb-2">
            🎨 Color &amp; Toy English Adventure
          </h1>
          <p className="text-gray-600 font-bold text-sm md:text-base">
            學習顏色單字、句型問答、色彩混合與玩具英語！
          </p>
        </div>

        {/* 關卡切換分頁 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {[
            { id: 1, title: 'Level 1', sub: '認識顏色 & 拼字' },
            { id: 2, title: 'Level 2', sub: 'What color is it?' },
            { id: 3, title: 'Level 3', sub: '混合顏色實驗室' },
            { id: 4, title: 'Level 4', sub: '顏色與玩具問答' },
          ].map((tab) => {
            const isActive = activeLevel === tab.id;
            const isDone = completedLevels.includes(tab.id);
            return (
              <button
                key={tab.id}
                onClick={() => {
                  playSound('pop');
                  setActiveLevel(tab.id);
                }}
                className={`p-3.5 rounded-2xl border-2 text-left transition-all relative ${
                  isActive
                    ? 'bg-orange-500 border-orange-600 text-white shadow-lg scale-[1.02]'
                    : 'bg-white border-gray-200 text-gray-700 hover:border-orange-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-black text-sm uppercase tracking-wider">{tab.title}</span>
                  {isDone && (
                    <CheckCircle2
                      className={`w-4 h-4 ${isActive ? 'text-yellow-200' : 'text-emerald-500'}`}
                    />
                  )}
                </div>
                <p className={`text-xs font-bold mt-0.5 ${isActive ? 'text-orange-100' : 'text-gray-500'}`}>
                  {tab.sub}
                </p>
              </button>
            );
          })}
        </div>

        {/* ================= 第一關畫面 ================= */}
        {activeLevel === 1 && (
          <div className="bg-white rounded-[2rem] p-6 md:p-8 shadow-xl border-4 border-amber-100">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div>
                <h2 className="text-2xl font-black text-gray-800">Level 1: Learn Colors &amp; Spelling</h2>
                <p className="text-sm font-bold text-gray-500">
                  {lvl1Mode === 'learn' && '點擊色卡聽英語發音，收集全部 7 個顏色即可挑戰聽力與拼字測驗！'}
                  {lvl1Mode === 'quiz' && activeLvl1Q?.type === 'listen' && '【第一部分：聽音辨色】聽聽看是哪一個顏色？'}
                  {lvl1Mode === 'quiz' && activeLvl1Q?.type === 'spell' && '【第二部分：看色拼字】點擊下方字母方塊，拼出正確的顏色單字！'}
                  {lvl1Mode === 'done' && '太棒了！你已經完全學會這 7 個顏色的發音與拼字！'}
                </p>
              </div>
              {lvl1Mode === 'learn' && (
                <button
                  onClick={startLvl1Quiz}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white font-black px-5 py-2.5 rounded-xl shadow transition flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>開始測驗 ({learnedColors.length}/7)</span>
                </button>
              )}
            </div>

            {lvl1Mode === 'learn' && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {COLORS.map((c) => {
                  const learned = learnedColors.includes(c.id);
                  return (
                    <button
                      key={c.id}
                      onClick={() => handleLearnColor(c)}
                      style={{ backgroundColor: c.hex, borderColor: c.border }}
                      className={`rounded-3xl p-6 border-b-8 shadow-md hover:-translate-y-1 active:translate-y-0.5 transition-all flex flex-col items-center justify-center relative ${
                        c.textDark ? 'text-gray-900' : 'text-white'
                      }`}
                    >
                      {learned && (
                        <span className="absolute top-3 right-3 bg-white/90 text-emerald-600 rounded-full p-1 shadow">
                          <CheckCircle2 className="w-4 h-4" />
                        </span>
                      )}
                      <Volume2 className="w-7 h-7 mb-2 opacity-90" />
                      <span className="text-2xl font-black tracking-wide">{c.name}</span>
                      <span className="text-xs font-bold opacity-85 mt-1">{c.zh}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {lvl1Mode === 'quiz' && activeLvl1Q && (
              <div className="text-center py-4">
                <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 font-black text-xs px-3 py-1 rounded-full mb-4">
                  <span>第 {lvl1QuizIdx + 1} / {lvl1QuizList.length} 題</span>
                  <span>•</span>
                  <span>{activeLvl1Q.type === 'listen' ? '聽音辨色' : '單字拼寫'}</span>
                </div>

                {/* 題型 A：聽音辨色 */}
                {activeLvl1Q.type === 'listen' && (
                  <>
                    <div className="mb-6">
                      <button
                        onClick={() => speak(activeLvl1Q.color.name)}
                        className="inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white font-black text-xl px-8 py-4 rounded-2xl shadow-lg transition"
                      >
                        <Volume2 className="w-7 h-7" />
                        <span>再聽一次發音</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
                      {COLORS.map((c) => (
                        <button
                          key={c.id}
                          onClick={() => handleLvl1ListenAnswer(c)}
                          style={{ backgroundColor: c.hex }}
                          className="h-24 rounded-2xl shadow-md hover:scale-105 transition border-4 border-white"
                          aria-label={c.name}
                        />
                      ))}
                    </div>
                  </>
                )}

                {/* 題型 B：看色拼字 */}
                {activeLvl1Q.type === 'spell' && (
                  <div className="max-w-xl mx-auto">
                    <div className="flex flex-col items-center mb-6">
                      <div
                        style={{ backgroundColor: activeLvl1Q.color.hex }}
                        className="w-28 h-28 rounded-3xl shadow-lg border-4 border-white mb-3 flex items-center justify-center"
                      >
                        <button
                          onClick={() => speak(activeLvl1Q.color.name)}
                          className="bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow transition"
                          title="聽發音"
                        >
                          <Volume2 className="w-6 h-6" />
                        </button>
                      </div>
                      <span className="text-sm font-black text-gray-500">
                        提示：{activeLvl1Q.color.zh}（共 {activeLvl1Q.color.name.length} 個字母）
                      </span>
                    </div>

                    {/* 拼字填空槽 */}
                    <div className="flex flex-wrap items-center justify-center gap-2 mb-6 min-h-[4rem]">
                      {Array.from({ length: activeLvl1Q.color.name.length }).map((_, idx) => {
                        const chosen = spellSelected[idx];
                        return (
                          <button
                            key={idx}
                            onClick={() => chosen && handleRemoveSpellTile(idx)}
                            className={`w-12 h-14 md:w-14 md:h-16 rounded-2xl font-black text-2xl md:text-3xl flex items-center justify-center border-b-4 transition-all ${
                              chosen
                                ? 'bg-indigo-600 text-white border-indigo-800 shadow-md hover:bg-indigo-500 cursor-pointer'
                                : 'bg-gray-100 text-gray-400 border-gray-300 border-dashed cursor-default'
                            }`}
                          >
                            {chosen ? chosen.char : '_'}
                          </button>
                        );
                      })}
                    </div>

                    {/* 打亂的字母按鈕池 */}
                    <div className="flex flex-wrap items-center justify-center gap-2.5 mb-5">
                      {spellPool.map((tile) => (
                        <button
                          key={tile.id}
                          disabled={tile.used || lvl1Locked}
                          onClick={() => handlePickSpellTile(tile)}
                          className={`w-12 h-14 md:w-14 md:h-16 rounded-2xl font-black text-2xl transition-all border-b-4 ${
                            tile.used
                              ? 'bg-gray-100 text-gray-300 border-gray-200 scale-95 cursor-not-allowed'
                              : 'bg-amber-400 hover:bg-amber-300 text-gray-900 border-amber-600 shadow-md active:translate-y-0.5'
                          }`}
                        >
                          {tile.char}
                        </button>
                      ))}
                    </div>

                    <div className="flex justify-center gap-3">
                      <button
                        onClick={handleClearSpell}
                        disabled={lvl1Locked || spellSelected.length === 0}
                        className="inline-flex items-center gap-1.5 text-xs font-black bg-gray-100 hover:bg-gray-200 disabled:opacity-40 text-gray-700 px-4 py-2 rounded-xl transition"
                      >
                        <Delete className="w-4 h-4" />
                        <span>清除重拼</span>
                      </button>
                      <button
                        onClick={() => speak(activeLvl1Q.color.name)}
                        className="inline-flex items-center gap-1.5 text-xs font-black bg-sky-100 hover:bg-sky-200 text-sky-700 px-4 py-2 rounded-xl transition"
                      >
                        <Volume2 className="w-4 h-4" />
                        <span>聽發音提示</span>
                      </button>
                    </div>
                  </div>
                )}

                {lvl1Feedback === 'correct' && (
                  <p className="mt-5 text-emerald-600 font-black text-lg animate-bounce">
                    🎉 Awesome! It&apos;s {activeLvl1Q.color.name}!
                  </p>
                )}
                {lvl1Feedback === 'wrong' && (
                  <p className="mt-5 text-rose-500 font-black text-base">
                    ❌ 再試一次喔！仔細聽發音看看！
                  </p>
                )}
              </div>
            )}

            {lvl1Mode === 'done' && (
              <div className="text-center py-8">
                <p className="text-2xl font-black text-emerald-600 mb-4">
                  🌟 第一關過關！你已經能聽懂並拼出所有顏色單字了！
                </p>
                <div className="flex justify-center gap-3">
                  <button
                    onClick={() => setLvl1Mode('learn')}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-black px-5 py-3 rounded-xl"
                  >
                    重新複習色卡
                  </button>
                  <button
                    onClick={() => setActiveLevel(2)}
                    className="bg-orange-500 hover:bg-orange-600 text-white font-black px-6 py-3 rounded-xl shadow"
                  >
                    前往第二關 →
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= 第二關畫面：文法句型 ================= */}
        {activeLevel === 2 && (
          <div className="bg-white rounded-[2rem] p-6 md:p-8 shadow-xl border-4 border-sky-100">
            <h2 className="text-2xl font-black text-gray-800 mb-1">Level 2: Grammar Practice</h2>
            <p className="text-sm font-bold text-gray-500 mb-6">
              練習句型問答：&quot;What color is it?&quot; → &quot;It&apos;s ___.&quot;
            </p>

            {!lvl2Done ? (
              <div className="max-w-xl mx-auto text-center">
                <div className="bg-sky-50 border-2 border-sky-200 rounded-3xl p-6 mb-6">
                  <button
                    onClick={() => speak('What color is it?')}
                    className="inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white font-black px-5 py-2 rounded-full text-base mb-5 shadow"
                  >
                    <Volume2 className="w-5 h-5" />
                    <span>What color is it?</span>
                  </button>

                  <div
                    style={{ backgroundColor: lvl2Questions[lvl2Idx].hex }}
                    className="w-32 h-32 rounded-3xl mx-auto shadow-lg border-4 border-white mb-5"
                  />

                  <div className="text-2xl md:text-3xl font-black text-gray-800">
                    It&apos;s{' '}
                    <span className="inline-block min-w-[110px] border-b-4 border-sky-500 text-sky-600 px-2">
                      {lvl2Selected ? lvl2Selected.name : '______'}
                    </span>
                    .
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {COLORS.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => handleLvl2Choice(c)}
                      className="bg-gray-100 hover:bg-sky-100 border-2 border-gray-200 hover:border-sky-400 text-gray-800 font-black py-3 px-4 rounded-2xl transition text-lg"
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
                <p className="text-xs font-bold text-gray-400 mt-4">
                  Question {lvl2Idx + 1} of {lvl2Questions.length}
                </p>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-2xl font-black text-sky-600 mb-4">
                  🎉 第二關過關！你已經熟練掌握 &quot;It&apos;s ___.&quot; 句型！
                </p>
                <button
                  onClick={() => setActiveLevel(3)}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-black px-6 py-3 rounded-xl shadow"
                >
                  前往第三關：混合顏色 →
                </button>
              </div>
            )}
          </div>
        )}

        {/* ================= 第三關畫面：混合顏色 ================= */}
        {activeLevel === 3 && (
          <div className="bg-white rounded-[2rem] p-6 md:p-8 shadow-xl border-4 border-purple-100">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <div>
                <h2 className="text-2xl font-black text-gray-800 flex items-center gap-2">
                  <FlaskConical className="w-7 h-7 text-purple-600" />
                  <span>Level 3: Color Mixing Lab</span>
                </h2>
                <p className="text-sm font-bold text-gray-500">
                  點選兩種原色放入調色盤，調配出 orange、green 和 purple！（已發現 {discoveredMixes.length}/3 種）
                </p>
              </div>
              <button
                onClick={resetMixer}
                className="inline-flex items-center gap-1.5 text-sm font-bold bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-xl"
              >
                <RotateCcw className="w-4 h-4" />
                <span>清空調色盤</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 bg-purple-50/70 border-2 border-purple-200 rounded-3xl p-6 mb-8">
              <div
                style={{ backgroundColor: slotA ? slotA.hex : '#F1F5F9' }}
                className="w-24 h-24 rounded-3xl border-4 border-dashed border-purple-300 flex items-center justify-center font-black text-lg shadow-inner"
              >
                <span className={slotA && slotA.id !== 'yellow' ? 'text-white' : 'text-gray-600'}>
                  {slotA ? slotA.name : '?'}
                </span>
              </div>

              <span className="text-3xl font-black text-purple-500">+</span>

              <div
                style={{ backgroundColor: slotB ? slotB.hex : '#F1F5F9' }}
                className="w-24 h-24 rounded-3xl border-4 border-dashed border-purple-300 flex items-center justify-center font-black text-lg shadow-inner"
              >
                <span className={slotB && slotB.id !== 'yellow' ? 'text-white' : 'text-gray-600'}>
                  {slotB ? slotB.name : '?'}
                </span>
              </div>

              <span className="text-3xl font-black text-purple-500">=</span>

              <div
                style={{ backgroundColor: mixResult ? mixResult.hex : '#E2E8F0' }}
                className="w-28 h-28 rounded-full border-4 border-white shadow-lg flex flex-col items-center justify-center transition-all"
              >
                <span className={`font-black text-lg ${mixResult && mixResult.name !== 'yellow' ? 'text-white' : 'text-gray-700'}`}>
                  {mixResult ? mixResult.name : 'Result'}
                </span>
                {mixResult && (
                  <span className={`text-xs font-bold ${mixResult.name !== 'yellow' ? 'text-white/90' : 'text-gray-600'}`}>
                    {mixResult.zh}
                  </span>
                )}
              </div>
            </div>

            {mixResult && (
              <div className="text-center mb-6">
                <p className="text-xl font-black text-purple-700">
                  ✨ {slotA.name} + {slotB.name} = {mixResult.name}!
                </p>
              </div>
            )}

            <div className="flex justify-center gap-4 mb-6">
              {PRIMARY_COLORS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => handleSelectPrimary(p)}
                  style={{ backgroundColor: p.hex }}
                  className={`px-7 py-4 rounded-2xl font-black text-xl shadow-md hover:scale-105 transition ${
                    p.id === 'yellow' ? 'text-gray-900' : 'text-white'
                  }`}
                >
                  + {p.name}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-3 pt-4 border-t border-gray-100">
              {MIX_RECIPES.map((r) => {
                const unlocked = discoveredMixes.includes(r.result);
                return (
                  <span
                    key={r.result}
                    style={{ backgroundColor: unlocked ? r.hex : '#F3F4F6' }}
                    className={`px-4 py-1.5 rounded-full text-xs font-black ${
                      unlocked ? 'text-white shadow' : 'text-gray-400'
                    }`}
                  >
                    {unlocked ? `✓ ${r.result} (${r.zh})` : `🔒 ${r.pair[0]} + ${r.pair[1]}`}
                  </span>
                );
              })}
            </div>

            {discoveredMixes.length === 3 && (
              <div className="text-center mt-6">
                <button
                  onClick={() => setActiveLevel(4)}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-black px-6 py-3 rounded-xl shadow"
                >
                  前往第四關：顏色與玩具問答 →
                </button>
              </div>
            )}
          </div>
        )}

        {/* ================= 第四關畫面：顏色與玩具問答 ================= */}
        {activeLevel === 4 && (
          <div className="bg-white rounded-[2rem] p-6 md:p-8 shadow-xl border-4 border-emerald-100">
            <h2 className="text-2xl font-black text-gray-800 mb-1">Level 4: Color &amp; Toy Q&amp;A</h2>
            <p className="text-sm font-bold text-gray-500 mb-6">
              觀察圖片中的玩具與顏色，完成英文句子！
            </p>

            {!lvl4Done && currentLvl4 ? (
              <div className="max-w-2xl mx-auto text-center">
                <div className="bg-emerald-50/70 border-2 border-emerald-200 rounded-3xl p-6 mb-6">
                  <div className="flex flex-wrap justify-center gap-2 mb-4">
                    <button
                      onClick={() => speak('What is it?')}
                      className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm px-4 py-2 rounded-full shadow"
                    >
                      <HelpCircle className="w-4 h-4" />
                      <span>What is it?</span>
                    </button>
                    <button
                      onClick={() => speak('What color is it?')}
                      className="inline-flex items-center gap-1.5 bg-teal-600 hover:bg-teal-700 text-white font-black text-sm px-4 py-2 rounded-full shadow"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>What color is it?</span>
                    </button>
                  </div>

                  <div className="my-4">
                    <ToyIllustration toyId={currentLvl4.toy.id} colorHex={currentLvl4.color.hex} />
                  </div>

                  <div className="text-2xl md:text-3xl font-black text-gray-800 mt-4">
                    It&apos;s a{' '}
                    <span
                      className={`inline-block min-w-[95px] border-b-4 px-2 ${
                        pickedColor
                          ? pickedColor.id === currentLvl4.color.id
                            ? 'border-emerald-500 text-emerald-600'
                            : 'border-rose-500 text-rose-500'
                          : 'border-gray-400 text-gray-400'
                      }`}
                    >
                      {pickedColor ? pickedColor.name : 'color'}
                    </span>{' '}
                    <span
                      className={`inline-block min-w-[95px] border-b-4 px-2 ${
                        pickedToy
                          ? pickedToy.id === currentLvl4.toy.id
                            ? 'border-emerald-500 text-emerald-600'
                            : 'border-rose-500 text-rose-500'
                          : 'border-gray-400 text-gray-400'
                      }`}
                    >
                      {pickedToy ? pickedToy.name : 'toy'}
                    </span>
                    .
                  </div>
                </div>

                {/* 雙重選擇區 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200">
                    <p className="text-xs font-black uppercase tracking-wider text-gray-500 mb-3">
                      1. Choose the Color (選擇顏色)
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {currentLvl4.colorChoices.map((c) => {
                        const isSelected = pickedColor && pickedColor.id === c.id;
                        return (
                          <button
                            key={c.id}
                            disabled={lvl4Transitioning}
                            onClick={() => handleLvl4PickColor(c)}
                            className={`py-2.5 px-2 rounded-xl font-black text-sm border-2 transition ${
                              isSelected
                                ? 'border-emerald-600 bg-emerald-100 text-emerald-900'
                                : 'border-gray-200 bg-white hover:border-emerald-400 text-gray-800'
                            }`}
                          >
                            {c.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200">
                    <p className="text-xs font-black uppercase tracking-wider text-gray-500 mb-3">
                      2. Choose the Toy (選擇玩具)
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {currentLvl4.toyChoices.map((t) => {
                        const isSelected = pickedToy && pickedToy.id === t.id;
                        return (
                          <button
                            key={t.id}
                            disabled={lvl4Transitioning}
                            onClick={() => handleLvl4PickToy(t)}
                            className={`py-2.5 px-2 rounded-xl font-black text-sm border-2 transition ${
                              isSelected
                                ? 'border-emerald-600 bg-emerald-100 text-emerald-900'
                                : 'border-gray-200 bg-white hover:border-emerald-400 text-gray-800'
                            }`}
                          >
                            {t.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <p className="text-xs font-bold text-gray-400 mt-5">
                  Toy Challenge {lvl4Index + 1} of {lvl4Questions.length}
                </p>
              </div>
            ) : (
              <div className="text-center py-8">
                <Trophy className="w-16 h-16 text-amber-500 mx-auto mb-3" />
                <h3 className="text-3xl font-black text-gray-900 mb-2">
                  Congratulations! 全部挑戰完成！
                </h3>
                <p className="text-gray-600 font-bold mb-6">
                  你的最終總分是 <span className="text-orange-600 font-black">{score}</span> 分！
                </p>
                <button
                  onClick={restartLvl4}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white font-black px-6 py-3 rounded-xl shadow"
                >
                  再玩一次第四關
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}