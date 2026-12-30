import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Volume2, CheckCircle2, Sparkles, ArrowRight, RotateCcw, Trophy, Palette, Delete, Star, Keyboard, BookOpen, X } from 'lucide-react';

const COLORS = [
  { id: 'yellow', name: 'yellow', audioFile: '/1304-yellow.mp3', hex: '#FACC15', bg: 'bg-yellow-400', border: 'border-yellow-500', text: 'text-yellow-950', lightBg: 'bg-yellow-50' },
  { id: 'pink', name: 'pink', audioFile: '/1304-pink.mp3', hex: '#F472B6', bg: 'bg-pink-400', border: 'border-pink-500', text: 'text-white', lightBg: 'bg-pink-50' },
  { id: 'red', name: 'red', audioFile: '/1304-red.mp3', hex: '#EF4444', bg: 'bg-red-500', border: 'border-red-600', text: 'text-white', lightBg: 'bg-red-50' },
  { id: 'green', name: 'green', audioFile: '/1304-green.mp3', hex: '#22C55E', bg: 'bg-green-500', border: 'border-green-600', text: 'text-white', lightBg: 'bg-green-50' },
  { id: 'blue', name: 'blue', audioFile: '/1304-blue.mp3', hex: '#3B82F6', bg: 'bg-blue-500', border: 'border-blue-600', text: 'text-white', lightBg: 'bg-blue-50' },
  { id: 'purple', name: 'purple', audioFile: '/1304-purple.mp3', hex: '#A855F7', bg: 'bg-purple-500', border: 'border-purple-600', text: 'text-white', lightBg: 'bg-purple-50' },
  { id: 'orange', name: 'orange', audioFile: '/149-orange.mp3', hex: '#F97316', bg: 'bg-orange-500', border: 'border-orange-600', text: 'text-white', lightBg: 'bg-orange-50' },
];

const MIX_RECIPES = [
  { id: 'orange', pair: ['red', 'yellow'], result: 'orange', label: 'Red + Yellow = Orange' },
  { id: 'green', pair: ['yellow', 'blue'], result: 'green', label: 'Yellow + Blue = Green' },
  { id: 'purple', pair: ['red', 'blue'], result: 'purple', label: 'Red + Blue = Purple' },
];

const TOYS = [
  { id: 'yo-yo', name: 'yo-yo', audioFile: '/1304-yo-yo.mp3' },
  { id: 'ball', name: 'ball', audioFile: '/1304-ball.mp3' },
  { id: 'doll', name: 'doll', audioFile: '/1304-doll.mp3' },
  { id: 'car', name: 'car', audioFile: '/1304-car.mp3' },
  { id: 'kite', name: 'kite', audioFile: '/1304-kite.mp3' },
  { id: 'robot', name: 'robot', audioFile: '/1304-robot.mp3' },
];

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getScrambledLetters(word) {
  const base = word.split('').map((char, idx) => ({
    id: `${word}-${idx}-${Math.random()}`,
    char,
    used: false,
  }));
  if (word.length <= 1) return base;
  let shuffled = shuffleArray(base);
  let attempts = 0;
  while (shuffled.map((t) => t.char).join('') === word && attempts < 10) {
    shuffled = shuffleArray(base);
    attempts += 1;
  }
  return shuffled;
}

function getScrambledTokens(tokens) {
  const base = tokens.map((word, idx) => ({
    id: `tok-${idx}-${Math.random()}`,
    word,
    used: false,
  }));
  if (tokens.length <= 1) return base;
  let shuffled = shuffleArray(base);
  let attempts = 0;
  while (shuffled.map((t) => t.word).join(' ') === tokens.join(' ') && attempts < 10) {
    shuffled = shuffleArray(base);
    attempts += 1;
  }
  return shuffled;
}

function ToyIllustration({ toyId, hexColor }) {
  switch (toyId) {
    case 'yo-yo':
      return (
        <svg viewBox="0 0 160 160" className="w-24 h-24 drop-shadow-md">
          <path d="M80 15 Q95 45 80 75" fill="none" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" strokeDasharray="6 4" />
          <circle cx="80" cy="100" r="42" fill={hexColor} stroke="#1E293B" strokeWidth="5" />
          <circle cx="80" cy="100" r="24" fill="white" fillOpacity="0.35" />
          <circle cx="80" cy="100" r="10" fill="#1E293B" />
        </svg>
      );
    case 'ball':
      return (
        <svg viewBox="0 0 160 160" className="w-24 h-24 drop-shadow-md">
          <circle cx="80" cy="80" r="56" fill={hexColor} stroke="#1E293B" strokeWidth="5" />
          <path d="M35 50 Q80 80 125 50" fill="none" stroke="white" strokeWidth="6" strokeOpacity="0.7" />
          <path d="M35 110 Q80 80 125 110" fill="none" stroke="white" strokeWidth="6" strokeOpacity="0.7" />
          <circle cx="62" cy="58" r="8" fill="white" fillOpacity="0.6" />
        </svg>
      );
    case 'doll':
      return (
        <svg viewBox="0 0 160 160" className="w-24 h-24 drop-shadow-md">
          <path d="M55 82 L35 135 L125 135 L105 82 Z" fill={hexColor} stroke="#1E293B" strokeWidth="5" strokeLinejoin="round" />
          <circle cx="80" cy="52" r="26" fill="#FDE68A" stroke="#1E293B" strokeWidth="5" />
          <path d="M54 48 Q80 22 106 48" fill="none" stroke="#78350F" strokeWidth="10" strokeLinecap="round" />
          <circle cx="71" cy="52" r="3" fill="#1E293B" />
          <circle cx="89" cy="52" r="3" fill="#1E293B" />
          <path d="M74 62 Q80 68 86 62" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'car':
      return (
        <svg viewBox="0 0 160 160" className="w-24 h-24 drop-shadow-md">
          <path d="M35 85 L52 52 L108 52 L125 85 Z" fill={hexColor} stroke="#1E293B" strokeWidth="5" strokeLinejoin="round" />
          <rect x="20" y="82" width="120" height="34" rx="14" fill={hexColor} stroke="#1E293B" strokeWidth="5" />
          <rect x="56" y="58" width="48" height="22" rx="4" fill="#E0F2FE" stroke="#1E293B" strokeWidth="3" />
          <circle cx="48" cy="118" r="16" fill="#334155" stroke="#1E293B" strokeWidth="4" />
          <circle cx="48" cy="118" r="6" fill="#CBD5E1" />
          <circle cx="112" cy="118" r="16" fill="#334155" stroke="#1E293B" strokeWidth="4" />
          <circle cx="112" cy="118" r="6" fill="#CBD5E1" />
        </svg>
      );
    case 'kite':
      return (
        <svg viewBox="0 0 160 160" className="w-24 h-24 drop-shadow-md">
          <polygon points="80,18 128,68 80,118 32,68" fill={hexColor} stroke="#1E293B" strokeWidth="5" strokeLinejoin="round" />
          <line x1="80" y1="18" x2="80" y2="118" stroke="#1E293B" strokeWidth="3" />
          <line x1="32" y1="68" x2="128" y2="68" stroke="#1E293B" strokeWidth="3" />
          <path d="M80 118 Q65 135 85 148" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'robot':
    default:
      return (
        <svg viewBox="0 0 160 160" className="w-24 h-24 drop-shadow-md">
          <line x1="80" y1="14" x2="80" y2="32" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
          <circle cx="80" cy="12" r="6" fill="#FACC15" stroke="#1E293B" strokeWidth="3" />
          <rect x="48" y="32" width="64" height="44" rx="10" fill={hexColor} stroke="#1E293B" strokeWidth="5" />
          <circle cx="66" cy="52" r="6" fill="white" stroke="#1E293B" strokeWidth="3" />
          <circle cx="94" cy="52" r="6" fill="white" stroke="#1E293B" strokeWidth="3" />
          <rect x="64" y="64" width="32" height="5" rx="2" fill="#1E293B" />
          <rect x="42" y="82" width="76" height="52" rx="12" fill={hexColor} stroke="#1E293B" strokeWidth="5" />
          <rect x="62" y="96" width="36" height="22" rx="4" fill="white" fillOpacity="0.6" stroke="#1E293B" strokeWidth="3" />
        </svg>
      );
  }
}

export default function ColorToyAdventure() {
  const [activeLevel, setActiveLevel] = useState(1);
  const [completedLevels, setCompletedLevels] = useState([]);

  // Popup Modal for Correct Answer Color Word
  const [correctPopup, setCorrectPopup] = useState(null); // { word, subText, colorObj }

  // Magic Dictionary Modal for Spelling Reference
  const [showMagicDict, setShowMagicDict] = useState(false);

  // Two Star Categories (Reset on page refresh / F5):
  // 1) levelStars: progress toward mastery (21 + 14 + 6 + 7 = 48)
  // 2) cumulativeStars: total stars earned in the current session
  const [levelStars, setLevelStars] = useState({ 1: 0, 2: 0, 3: 0, 4: 0 });
  const [cumulativeStars, setCumulativeStars] = useState(0);

  const audioCtxRef = useRef(null);
  const correctAudioRef = useRef(null);
  const colorAudioRef = useRef(null);
  const typingInputRef = useRef(null);

  // Level 1 states: Explore + Listening (7 colors) + Tile Spelling (7 colors) + Keyboard Dictation (7 colors)
  const [exploredColors, setExploredColors] = useState([]);
  const [lvl1Mode, setLvl1Mode] = useState('explore'); // 'explore' | 'listen' | 'spell' | 'type'
  const [lvl1QuizQueue, setLvl1QuizQueue] = useState([]);
  const [lvl1QuizTarget, setLvl1QuizTarget] = useState(COLORS[0]);
  const [lvl1QuizScore, setLvl1QuizScore] = useState(0);
  const [lvl1Feedback, setLvl1Feedback] = useState(null);

  // Level 1 Tile Spelling states (7 colors)
  const [lvl1SpellQueue, setLvl1SpellQueue] = useState([]);
  const [lvl1SpellTarget, setLvl1SpellTarget] = useState(COLORS[0]);
  const [lvl1SpellInput, setLvl1SpellInput] = useState([]);
  const [lvl1SpellPool, setLvl1SpellPool] = useState([]);
  const [lvl1SpellScore, setLvl1SpellScore] = useState(0);
  const [lvl1SpellFeedback, setLvl1SpellFeedback] = useState(null);

  // Level 1 Keyboard Memorization & Typing states (7 colors)
  const [lvl1TypeQueue, setLvl1TypeQueue] = useState([]);
  const [lvl1TypeTarget, setLvl1TypeTarget] = useState(COLORS[0]);
  const [lvl1TypedText, setLvl1TypedText] = useState('');
  const [lvl1TypeScore, setLvl1TypeScore] = useState(0);
  const [lvl1TypeFeedback, setLvl1TypeFeedback] = useState(null);

  // Level 2 states: Stage 1 ('fill', 7 colors) & Stage 2 ('unscramble', 7 colors)
  const [lvl2SubMode, setLvl2SubMode] = useState('fill'); // 'fill' | 'unscramble'
  const [lvl2FillQuestions, setLvl2FillQuestions] = useState([]);
  const [lvl2FillIndex, setLvl2FillIndex] = useState(0);
  const [lvl2FillDoneCount, setLvl2FillDoneCount] = useState(0);
  const [lvl2Selected, setLvl2Selected] = useState(null);
  const [lvl2IsCorrect, setLvl2IsCorrect] = useState(false);

  const [lvl2UnscrambleQuestions, setLvl2UnscrambleQuestions] = useState([]);
  const [lvl2UnscrambleIndex, setLvl2UnscrambleIndex] = useState(0);
  const [lvl2UnscrambleDoneCount, setLvl2UnscrambleDoneCount] = useState(0);
  const [lvl2UnscrambleChosen, setLvl2UnscrambleChosen] = useState([]);
  const [lvl2UnscramblePool, setLvl2UnscramblePool] = useState([]);
  const [lvl2UnscrambleFeedback, setLvl2UnscrambleFeedback] = useState(null);

  // Level 3 states: Two Stages ('mix' = Mix two colors -> result, 'reverse' = Given result -> pick two colors)
  const [lvl3SubMode, setLvl3SubMode] = useState('mix');
  const [mixSlot1, setMixSlot1] = useState(null);
  const [mixSlot2, setMixSlot2] = useState(null);
  const [mixedFound, setMixedFound] = useState([]);
  const [mixMessage, setMixMessage] = useState('Pick two primary colors (Red, Yellow, Blue) to mix!');

  // Level 3 Stage 2 (Reverse: Result -> Two Colors)
  const [revRecipes, setRevRecipes] = useState([]);
  const [revIndex, setRevIndex] = useState(0);
  const [revSlot1, setRevSlot1] = useState(null);
  const [revSlot2, setRevSlot2] = useState(null);
  const [revSolvedList, setRevSolvedList] = useState([]);
  const [revFeedback, setRevFeedback] = useState(null);

  // Level 4 states: Toy + Color Q&A (All 7 colors in random order)
  const [lvl4Questions, setLvl4Questions] = useState([]);
  const [lvl4Index, setLvl4Index] = useState(0);
  const [lvl4ChosenColor, setLvl4ChosenColor] = useState(null);
  const [lvl4ChosenToy, setLvl4ChosenToy] = useState(null);
  const [lvl4Solved, setLvl4Solved] = useState(false);
  const [lvl4Feedback, setLvl4Feedback] = useState(null);

  const triggerCorrectPopup = useCallback((colorObj, wordOverride = null, subText = null, duration = 900) => {
    setCorrectPopup({
      colorObj,
      word: wordOverride || colorObj.name,
      subText,
    });
    setTimeout(() => {
      setCorrectPopup(null);
    }, duration);
  }, []);

  const addStar = useCallback((lvl, maxStars) => {
    setLevelStars((prev) => ({
      ...prev,
      [lvl]: Math.min(maxStars, (prev[lvl] || 0) + 1),
    }));
    setCumulativeStars((prev) => prev + 1);
  }, []);

  const masteryStars = levelStars[1] + levelStars[2] + levelStars[3] + levelStars[4];
  const maxMasteryStars = 48;

  const playFallbackSuccess = useCallback(() => {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContextClass();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      const now = ctx.currentTime;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.1);
      osc.frequency.setValueAtTime(783.99, now + 0.2);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
      osc.start(now);
      osc.stop(now + 0.35);
    } catch {
      // Ignore audio errors
    }
  }, []);

  const playSound = useCallback(
    (type) => {
      try {
        if (type === 'success') {
          if (!correctAudioRef.current) {
            correctAudioRef.current = new Audio('/correct.mp3');
          }
          correctAudioRef.current.currentTime = 0;
          const playPromise = correctAudioRef.current.play();
          if (playPromise !== undefined) {
            playPromise.catch(() => {
              playFallbackSuccess();
            });
          }
          return;
        }

        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioContextClass();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === 'suspended') {
          ctx.resume();
        }
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        const now = ctx.currentTime;
        if (type === 'pop') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(520, now);
          osc.frequency.exponentialRampToValueAtTime(780, now + 0.08);
          gain.gain.setValueAtTime(0.15, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.09);
          osc.start(now);
          osc.stop(now + 0.09);
        } else if (type === 'error') {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(220, now);
          osc.frequency.linearRampToValueAtTime(160, now + 0.2);
          gain.gain.setValueAtTime(0.15, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.22);
          osc.start(now);
          osc.stop(now + 0.22);
        }
      } catch {
        // Ignore audio errors on restricted browsers
      }
    },
    [playFallbackSuccess]
  );

  // Female English voice slowed down by 10% (0.82) for full sentences
  const speakSentence = useCallback((text) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.82;

    const voices = window.speechSynthesis.getVoices();
    const femaleVoice =
      voices.find(
        (v) =>
          v.lang.startsWith('en') &&
          /female|samantha|victoria|karen|zira|aria|jenny|google us english/i.test(v.name)
      ) || voices.find((v) => v.lang.startsWith('en'));

    if (femaleVoice) {
      utterance.voice = femaleVoice;
    }

    window.speechSynthesis.speak(utterance);
  }, []);

  // Speak helper: plays MP3 when text matches a color name, toy name, or "What color is it?", otherwise uses TTS
  const speak = useCallback(
    (text) => {
      const normalized = String(text || '').trim().toLowerCase();

      if (normalized === 'what color is it?' || normalized === 'what color is it') {
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
          window.speechSynthesis.cancel();
        }
        try {
          if (colorAudioRef.current) {
            colorAudioRef.current.pause();
            colorAudioRef.current.currentTime = 0;
          }
          const audio = new Audio('/1304-what color is it.mp3');
          colorAudioRef.current = audio;
          const playPromise = audio.play();
          if (playPromise !== undefined) {
            playPromise.catch(() => {
              speakSentence(text);
            });
          }
          return;
        } catch {
          speakSentence(text);
          return;
        }
      }

      const matchedColor = COLORS.find((c) => c.id === normalized || c.name.toLowerCase() === normalized);
      const matchedToy = TOYS.find((t) => t.id === normalized || t.name.toLowerCase() === normalized);
      const targetAudioFile = (matchedColor && matchedColor.audioFile) || (matchedToy && matchedToy.audioFile);

      if (targetAudioFile) {
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
          window.speechSynthesis.cancel();
        }
        try {
          if (colorAudioRef.current) {
            colorAudioRef.current.pause();
            colorAudioRef.current.currentTime = 0;
          }
          const audio = new Audio(targetAudioFile);
          colorAudioRef.current = audio;
          const playPromise = audio.play();
          if (playPromise !== undefined) {
            playPromise.catch(() => {
              speakSentence(text);
            });
          }
          return;
        } catch {
          speakSentence(text);
          return;
        }
      }

      speakSentence(text);
    },
    [speakSentence]
  );

  const openMagicDictionary = () => {
    playSound('pop');
    setShowMagicDict(true);
  };

  const closeMagicDictionary = () => {
    playSound('pop');
    setShowMagicDict(false);
    if (activeLevel === 1 && lvl1Mode === 'type' && typingInputRef.current) {
      setTimeout(() => typingInputRef.current && typingInputRef.current.focus(), 50);
    }
  };

  const markLevelComplete = useCallback((lvl) => {
    setCompletedLevels((prev) => (prev.includes(lvl) ? prev : [...prev, lvl]));
  }, []);

  // Initialize Level 2 Part 1 (Fill in the blank: all 7 colors in random order)
  const startLevel2Fill = useCallback(() => {
    const pickedColors = shuffleArray(COLORS);
    setLvl2SubMode('fill');
    setLvl2FillQuestions(pickedColors);
    setLvl2FillIndex(0);
    setLvl2Selected(null);
    setLvl2IsCorrect(false);
    setTimeout(() => speak('What color is it?'), 250);
  }, [speak]);

  // Initialize Level 2 Part 2 (Sentence Unscramble: all 7 colors in random order)
  const startLevel2Unscramble = useCallback(() => {
    const pickedColors = shuffleArray(COLORS);
    const uList = pickedColors.map((colorObj, idx) => {
      if (idx % 2 === 0) {
        return {
          color: colorObj,
          tokens: ['What', 'color', 'is', 'it?'],
          targetSentence: 'What color is it?',
          promptAudio: 'Put the question in order: What color is it?',
          hintLabel: 'Unscramble the question!',
        };
      }
      return {
        color: colorObj,
        tokens: ["It's", `${colorObj.name}.`],
        targetSentence: `It's ${colorObj.name}.`,
        promptAudio: `Put the answer in order: It's ${colorObj.name}.`,
        hintLabel: 'Unscramble the answer!',
      };
    });
    setLvl2SubMode('unscramble');
    setLvl2UnscrambleQuestions(uList);
    setLvl2UnscrambleIndex(0);
    setLvl2UnscrambleChosen([]);
    setLvl2UnscramblePool(getScrambledTokens(uList[0].tokens));
    setLvl2UnscrambleFeedback(null);
    setTimeout(() => speak(uList[0].promptAudio), 250);
  }, [speak]);

  // Initialize Level 3 Reverse Stage
  const startLevel3Reverse = useCallback(() => {
    const ordered = shuffleArray(MIX_RECIPES);
    setRevRecipes(ordered);
    setRevIndex(0);
    setRevSlot1(null);
    setRevSlot2(null);
    setRevFeedback(null);
    setLvl3SubMode('reverse');
    setTimeout(() => speak(`How do you make ${ordered[0].result}?`), 250);
  }, [speak]);

  // Initialize Level 4 (All 7 colors in random order paired with toys)
  const startLevel4 = useCallback(() => {
    const shuffledColors = shuffleArray(COLORS);
    const shuffledToys = shuffleArray(TOYS);
    const generated = shuffledColors.map((colorObj, i) => ({
      color: colorObj,
      toy: shuffledToys[i % shuffledToys.length],
    }));
    setLvl4Questions(generated);
    setLvl4Index(0);
    setLvl4ChosenColor(null);
    setLvl4ChosenToy(null);
    setLvl4Solved(false);
    setLvl4Feedback(null);
    setTimeout(() => speak('What is it?'), 250);
  }, [speak]);

  useEffect(() => {
    if (activeLevel === 2) {
      startLevel2Fill();
    } else if (activeLevel === 4) {
      startLevel4();
    }
  }, [activeLevel, startLevel2Fill, startLevel4]);

  useEffect(() => {
    if (activeLevel === 1 && lvl1Mode === 'type' && typingInputRef.current && !showMagicDict) {
      typingInputRef.current.focus();
    }
  }, [activeLevel, lvl1Mode, lvl1TypeTarget, showMagicDict]);

  // --- Level 1 Handlers ---
  const handleExploreColor = (colorObj) => {
    playSound('pop');
    speak(colorObj.name);
    if (!exploredColors.includes(colorObj.id)) {
      setExploredColors((prev) => [...prev, colorObj.id]);
    }
  };

  const startLvl1ListenQuiz = () => {
    const queue = shuffleArray(COLORS);
    setLvl1Mode('listen');
    setLvl1QuizQueue(queue);
    setLvl1QuizScore(0);
    setLvl1QuizTarget(queue[0]);
    setLvl1Feedback(null);
    setTimeout(() => speak(queue[0].name), 200);
  };

  const setupSpellChallenge = useCallback(
    (colorObj) => {
      setLvl1SpellTarget(colorObj);
      setLvl1SpellInput([]);
      setLvl1SpellPool(getScrambledLetters(colorObj.name));
      setLvl1SpellFeedback(null);
      setTimeout(() => speak(colorObj.name), 200);
    },
    [speak]
  );

  const startLvl1SpellQuiz = useCallback(() => {
    const queue = shuffleArray(COLORS);
    setLvl1Mode('spell');
    setLvl1SpellQueue(queue);
    setLvl1SpellScore(0);
    setupSpellChallenge(queue[0]);
  }, [setupSpellChallenge]);

  const setupTypeChallenge = useCallback(
    (colorObj) => {
      setLvl1TypeTarget(colorObj);
      setLvl1TypedText('');
      setLvl1TypeFeedback(null);
      setTimeout(() => speak(colorObj.name), 200);
    },
    [speak]
  );

  const startLvl1TypeQuiz = useCallback(() => {
    const queue = shuffleArray(COLORS);
    setLvl1Mode('type');
    setLvl1TypeQueue(queue);
    setLvl1TypeScore(0);
    setupTypeChallenge(queue[0]);
  }, [setupTypeChallenge]);

  const handleLvl1ListenAnswer = (colorObj) => {
    if (lvl1Feedback === 'correct') return;
    if (colorObj.id === lvl1QuizTarget.id) {
      playSound('success');
      setLvl1Feedback('correct');
      triggerCorrectPopup(colorObj, colorObj.name, null, 850);
      addStar(1, 21);
      const newScore = lvl1QuizScore + 1;
      setLvl1QuizScore(newScore);
      setTimeout(() => {
        if (newScore >= COLORS.length) {
          startLvl1SpellQuiz();
        } else {
          const next = lvl1QuizQueue[newScore] || COLORS[newScore % COLORS.length];
          setLvl1QuizTarget(next);
          setLvl1Feedback(null);
          speak(next.name);
        }
      }, 900);
    } else {
      playSound('error');
      speak(lvl1QuizTarget.name);
      setLvl1Feedback('wrong');
    }
  };

  const handleSpellLetterClick = (tile) => {
    if (tile.used || lvl1SpellFeedback === 'correct') return;
    playSound('pop');
    const updatedPool = lvl1SpellPool.map((t) => (t.id === tile.id ? { ...t, used: true } : t));
    const updatedInput = [...lvl1SpellInput, tile];
    setLvl1SpellPool(updatedPool);
    setLvl1SpellInput(updatedInput);

    const currentWord = updatedInput.map((t) => t.char).join('');
    if (currentWord.length === lvl1SpellTarget.name.length) {
      if (currentWord === lvl1SpellTarget.name) {
        setLvl1SpellFeedback('correct');
        const nextScore = lvl1SpellScore + 1;
        setTimeout(() => {
          playSound('success');
          triggerCorrectPopup(lvl1SpellTarget, lvl1SpellTarget.name, null, 900);
          addStar(1, 21);
          setLvl1SpellScore(nextScore);
          setTimeout(() => {
            if (nextScore >= COLORS.length) {
              startLvl1TypeQuiz();
            } else {
              const nextColor = lvl1SpellQueue[nextScore] || COLORS[nextScore % COLORS.length];
              setupSpellChallenge(nextColor);
            }
          }, 950);
        }, 500);
      } else {
        playSound('error');
        speak(lvl1SpellTarget.name);
        setLvl1SpellFeedback('wrong');
        setTimeout(() => {
          setLvl1SpellInput([]);
          setLvl1SpellPool((prev) => prev.map((t) => ({ ...t, used: false })));
          setLvl1SpellFeedback(null);
        }, 900);
      }
    }
  };

  const handleSpellBackspace = () => {
    if (lvl1SpellInput.length === 0 || lvl1SpellFeedback === 'correct') return;
    playSound('pop');
    const lastTile = lvl1SpellInput[lvl1SpellInput.length - 1];
    setLvl1SpellInput((prev) => prev.slice(0, -1));
    setLvl1SpellPool((prev) => prev.map((t) => (t.id === lastTile.id ? { ...t, used: false } : t)));
    setLvl1SpellFeedback(null);
  };

  const handleReshuffleTiles = () => {
    if (lvl1SpellFeedback === 'correct') return;
    playSound('pop');
    setLvl1SpellInput([]);
    setLvl1SpellPool(getScrambledLetters(lvl1SpellTarget.name));
    setLvl1SpellFeedback(null);
  };

  const verifyTypedAnswer = useCallback(
    (rawValue) => {
      if (lvl1TypeFeedback === 'correct') return;
      const cleaned = rawValue.trim().toLowerCase();
      if (!cleaned) return;

      if (cleaned === lvl1TypeTarget.name.toLowerCase()) {
        playSound('success');
        setLvl1TypeFeedback('correct');
        triggerCorrectPopup(lvl1TypeTarget, lvl1TypeTarget.name, null, 900);
        addStar(1, 21);
        const nextScore = lvl1TypeScore + 1;
        setLvl1TypeScore(nextScore);

        setTimeout(() => {
          if (nextScore >= COLORS.length) {
            markLevelComplete(1);
            setActiveLevel(2);
          } else {
            const nextColor = lvl1TypeQueue[nextScore] || COLORS[nextScore % COLORS.length];
            setupTypeChallenge(nextColor);
          }
        }, 950);
      } else {
        playSound('error');
        speak(lvl1TypeTarget.name);
        setLvl1TypeFeedback('wrong');
      }
    },
    [
      lvl1TypeFeedback,
      lvl1TypeTarget,
      lvl1TypeScore,
      lvl1TypeQueue,
      playSound,
      speak,
      triggerCorrectPopup,
      addStar,
      markLevelComplete,
      setupTypeChallenge,
    ]
  );

  const handleTypeSubmit = (e) => {
    e.preventDefault();
    verifyTypedAnswer(lvl1TypedText);
  };

  const handleDirectUnderlineInput = (e) => {
    if (lvl1TypeFeedback === 'correct') return;
    const lettersOnly = e.target.value.replace(/[^a-zA-Z]/g, '').slice(0, lvl1TypeTarget.name.length);
    setLvl1TypedText(lettersOnly);
    if (lvl1TypeFeedback === 'wrong') setLvl1TypeFeedback(null);
  };

  const handleDirectUnderlineKeyDown = (e) => {
    if (lvl1TypeFeedback === 'correct') return;
    if (e.key === 'Enter') {
      e.preventDefault();
      verifyTypedAnswer(lvl1TypedText);
    }
  };

  // --- Level 2 Stage 1 Handlers (Fill-in-the-blank: all 7 colors) ---
  const currentLvl2FillColor = lvl2FillQuestions[lvl2FillIndex] || COLORS[0];

  const handleLvl2FillSelect = (colorObj) => {
    if (lvl2IsCorrect) return;
    setLvl2Selected(colorObj.id);
    if (colorObj.id === currentLvl2FillColor.id) {
      playSound('success');
      setLvl2IsCorrect(true);
      triggerCorrectPopup(colorObj, colorObj.name, `It's ${colorObj.name}.`, 1000);
      addStar(2, 14);
      setLvl2FillDoneCount((prev) => Math.min(COLORS.length, prev + 1));

      setTimeout(() => {
        if (lvl2FillIndex + 1 >= lvl2FillQuestions.length) {
          startLevel2Unscramble();
        } else {
          const nextIdx = lvl2FillIndex + 1;
          setLvl2FillIndex(nextIdx);
          setLvl2Selected(null);
          setLvl2IsCorrect(false);
          speak('What color is it?');
        }
      }, 1050);
    } else {
      playSound('error');
      speak(`Not ${colorObj.name}. What color is it?`);
    }
  };

  // --- Level 2 Stage 2 Handlers (Sentence Unscramble: all 7 colors) ---
  const currentLvl2UnscrambleQ = lvl2UnscrambleQuestions[lvl2UnscrambleIndex] || {
    color: COLORS[0],
    tokens: ['What', 'color', 'is', 'it?'],
    targetSentence: 'What color is it?',
    promptAudio: 'What color is it?',
    hintLabel: 'Unscramble the sentence!',
  };

  const handleLvl2TokenPick = (tok) => {
    if (tok.used || lvl2UnscrambleFeedback === 'correct') return;
    playSound('pop');
    const updatedPool = lvl2UnscramblePool.map((t) =>
      t.id === tok.id ? { ...t, used: true } : t
    );
    const updatedChosen = [...lvl2UnscrambleChosen, tok];
    setLvl2UnscramblePool(updatedPool);
    setLvl2UnscrambleChosen(updatedChosen);
    setLvl2UnscrambleFeedback(null);

    if (updatedChosen.length === currentLvl2UnscrambleQ.tokens.length) {
      const built = updatedChosen.map((t) => t.word).join(' ');
      if (built === currentLvl2UnscrambleQ.targetSentence) {
        playSound('success');
        setLvl2UnscrambleFeedback('correct');
        triggerCorrectPopup(
          currentLvl2UnscrambleQ.color,
          currentLvl2UnscrambleQ.color.name,
          currentLvl2UnscrambleQ.targetSentence,
          1100
        );
        addStar(2, 14);
        setLvl2UnscrambleDoneCount((prev) => Math.min(COLORS.length, prev + 1));

        setTimeout(() => {
          if (lvl2UnscrambleIndex + 1 >= lvl2UnscrambleQuestions.length) {
            markLevelComplete(2);
            setActiveLevel(3);
          } else {
            const nextIdx = lvl2UnscrambleIndex + 1;
            const nextQ = lvl2UnscrambleQuestions[nextIdx];
            setLvl2UnscrambleIndex(nextIdx);
            setLvl2UnscrambleChosen([]);
            setLvl2UnscramblePool(getScrambledTokens(nextQ.tokens));
            setLvl2UnscrambleFeedback(null);
            speak(nextQ.promptAudio);
          }
        }, 1150);
      } else {
        playSound('error');
        setLvl2UnscrambleFeedback('wrong');
        speak('Try again! Check the word order.');
        setTimeout(() => {
          setLvl2UnscrambleChosen([]);
          setLvl2UnscramblePool((prev) => prev.map((t) => ({ ...t, used: false })));
          setLvl2UnscrambleFeedback(null);
        }, 1000);
      }
    }
  };

  const handleLvl2TokenUndo = () => {
    if (lvl2UnscrambleChosen.length === 0 || lvl2UnscrambleFeedback === 'correct') return;
    playSound('pop');
    const lastTok = lvl2UnscrambleChosen[lvl2UnscrambleChosen.length - 1];
    setLvl2UnscrambleChosen((prev) => prev.slice(0, -1));
    setLvl2UnscramblePool((prev) =>
      prev.map((t) => (t.id === lastTok.id ? { ...t, used: false } : t))
    );
    setLvl2UnscrambleFeedback(null);
  };

  // --- Level 3 Stage 1 (Mix -> Result, auto-advances to Part 2 when all 3 found) ---
  const primaryColors = COLORS.filter((c) => ['red', 'yellow', 'blue'].includes(c.id));

  const handlePickMixColor = (colorId) => {
    playSound('pop');
    speak(colorId);
    if (!mixSlot1) {
      setMixSlot1(colorId);
      setMixMessage('Great! Now pick a second color.');
      return;
    }
    if (!mixSlot2) {
      if (mixSlot1 === colorId) {
        setMixMessage('Pick a DIFFERENT second color to mix!');
        return;
      }
      setMixSlot2(colorId);
      const recipe = MIX_RECIPES.find(
        (r) => r.pair.includes(mixSlot1) && r.pair.includes(colorId)
      );
      if (recipe) {
        playSound('success');
        const resColorObj = COLORS.find((c) => c.id === recipe.result) || COLORS[0];
        triggerCorrectPopup(resColorObj, recipe.result, recipe.label, 1100);
        const sentence = `${mixSlot1} and ${colorId} make ${recipe.result}!`;
        setMixMessage(`✨ ${sentence}`);
        setMixedFound((prev) => {
          if (!prev.includes(recipe.id)) {
            addStar(3, 6);
            const updated = [...prev, recipe.id];
            if (updated.length === MIX_RECIPES.length) {
              setTimeout(() => {
                startLevel3Reverse();
              }, 1200);
            }
            return updated;
          }
          return prev;
        });
      }
    } else {
      setMixSlot1(colorId);
      setMixSlot2(null);
      setMixMessage('Great! Now pick a second color.');
    }
  };

  const resetMixSlots = () => {
    setMixSlot1(null);
    setMixSlot2(null);
    setMixMessage('Pick two primary colors (Red, Yellow, Blue) to mix!');
  };

  const currentMixResult =
    mixSlot1 && mixSlot2
      ? MIX_RECIPES.find((r) => r.pair.includes(mixSlot1) && r.pair.includes(mixSlot2))
      : null;

  // --- Level 3 Stage 2 (Result -> Two Colors, auto-advances to next & Level 4) ---
  const currentRevRecipe = revRecipes[revIndex] || MIX_RECIPES[0];

  const handlePickRevColor = (colorId) => {
    if (revFeedback === 'correct') return;
    playSound('pop');
    speak(colorId);

    if (!revSlot1) {
      setRevSlot1(colorId);
      setRevFeedback(null);
      return;
    }

    if (revSlot1 === colorId) {
      setRevFeedback('same');
      speak('Pick two different colors!');
      return;
    }

    setRevSlot2(colorId);
    const isMatch =
      currentRevRecipe.pair.includes(revSlot1) && currentRevRecipe.pair.includes(colorId);

    if (isMatch) {
      playSound('success');
      setRevFeedback('correct');
      const resColorObj = COLORS.find((c) => c.id === currentRevRecipe.result) || COLORS[0];
      triggerCorrectPopup(resColorObj, currentRevRecipe.result, currentRevRecipe.label, 1000);
      setRevSolvedList((prev) => {
        if (!prev.includes(currentRevRecipe.id)) {
          addStar(3, 6);
          return [...prev, currentRevRecipe.id];
        }
        return prev;
      });

      setTimeout(() => {
        if (revIndex + 1 >= revRecipes.length) {
          markLevelComplete(3);
          setActiveLevel(4);
        } else {
          const nextIdx = revIndex + 1;
          setRevIndex(nextIdx);
          setRevSlot1(null);
          setRevSlot2(null);
          setRevFeedback(null);
          speak(`How do you make ${revRecipes[nextIdx].result}?`);
        }
      }, 1050);
    } else {
      playSound('error');
      setRevFeedback('wrong');
      speak(`Not quite! Try again to make ${currentRevRecipe.result}.`);
      setTimeout(() => {
        setRevSlot1(null);
        setRevSlot2(null);
        setRevFeedback(null);
      }, 950);
    }
  };

  const resetRevSlots = () => {
    if (revFeedback === 'correct') return;
    setRevSlot1(null);
    setRevSlot2(null);
    setRevFeedback(null);
  };

  // --- Level 4 Handlers (All 7 colors in random order, auto-advance on correct) ---
  const currentLvl4Q = lvl4Questions[lvl4Index] || { color: COLORS[0], toy: TOYS[0] };

  const evaluateLvl4Selection = (pickedColor, pickedToy) => {
    if (!pickedColor || !pickedToy) return;
    if (pickedColor === currentLvl4Q.color.id && pickedToy === currentLvl4Q.toy.id) {
      setLvl4Solved(true);
      setLvl4Feedback('correct');
      const answerSentence = `It's a ${pickedColor} ${pickedToy}!`;

      setTimeout(() => {
        playSound('success');
        triggerCorrectPopup(
          currentLvl4Q.color,
          currentLvl4Q.color.name,
          answerSentence,
          1700
        );
        addStar(4, 7);
        speak(answerSentence);

        setTimeout(() => {
          if (lvl4Index + 1 >= lvl4Questions.length) {
            markLevelComplete(4);
            setLvl4Feedback('finished');
          } else {
            const nextIdx = lvl4Index + 1;
            setLvl4Index(nextIdx);
            setLvl4ChosenColor(null);
            setLvl4ChosenToy(null);
            setLvl4Solved(false);
            setLvl4Feedback(null);
            speak('What is it?');
          }
        }, 1800);
      }, 500);
    } else {
      playSound('error');
      setLvl4Feedback('wrong');
      speak('Try again! Look at the color and the toy.');
    }
  };

  const handleLvl4ColorPick = (colorId) => {
    if (lvl4Solved) return;
    playSound('pop');
    speak(colorId);
    setLvl4ChosenColor(colorId);
    setLvl4Feedback(null);
    evaluateLvl4Selection(colorId, lvl4ChosenToy);
  };

  const handleLvl4ToyPick = (toyId) => {
    if (lvl4Solved) return;
    playSound('pop');
    speak(toyId);
    setLvl4ChosenToy(toyId);
    setLvl4Feedback(null);
    evaluateLvl4Selection(lvl4ChosenColor, toyId);
  };

  return (
    <div className="h-[calc(100vh-8.5rem)] overflow-hidden bg-gradient-to-b from-amber-50 via-rose-50 to-sky-50 pt-1.5 pb-1.5 px-2 sm:px-4 font-sans flex flex-col justify-center relative">
      {/* Correct Answer Color Word Popup Modal */}
      {correctPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-[2px] pointer-events-none">
          <div
            className={`${correctPopup.colorObj.bg} ${correctPopup.colorObj.text} border-8 border-white rounded-[2.5rem] px-12 py-8 shadow-2xl flex flex-col items-center justify-center transform scale-100 animate-bounce`}
          >
            <div className="flex items-center gap-2 text-sm font-black uppercase tracking-widest opacity-90 mb-1">
              <CheckCircle2 size={24} /> Correct!
            </div>
            <div className="text-5xl md:text-6xl font-black tracking-wide">
              {correctPopup.word}
            </div>
            {correctPopup.subText && (
              <div className="mt-2 text-xl md:text-2xl font-black opacity-95">
                {correctPopup.subText}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Magic Dictionary Modal (Summoned when forgetting spelling) */}
      {showMagicDict && (
        <div
          onClick={closeMagicDictionary}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-gradient-to-b from-amber-50 to-white border-4 border-amber-400 rounded-[2rem] max-w-2xl w-full p-6 shadow-2xl relative"
          >
            <button
              type="button"
              onClick={closeMagicDictionary}
              className="absolute top-4 right-4 p-2 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-900 transition"
              aria-label="Close Magic Dictionary"
            >
              <X size={22} />
            </button>

            <div className="flex items-center justify-center gap-2.5 mb-1">
              <span className="bg-amber-400 text-amber-950 p-2 rounded-2xl shadow-xs">
                <BookOpen size={24} />
              </span>
              <h3 className="text-2xl md:text-3xl font-black text-amber-950">
                ✨ Magic Color Dictionary
              </h3>
            </div>
            <p className="text-center text-sm font-bold text-amber-800 mb-4">
              Tap any color card to hear its name and check the spelling!
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {COLORS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    playSound('pop');
                    speak(c.name);
                  }}
                  className={`${c.bg} ${c.text} rounded-2xl py-4 px-3 flex flex-col items-center justify-center shadow-md hover:scale-105 active:scale-95 transition border-4 border-white ring-2 ring-amber-200`}
                >
                  <Volume2 size={20} className="mb-1 opacity-90" />
                  <span className="text-xl md:text-2xl font-black tracking-wide">{c.name}</span>
                </button>
              ))}
            </div>

            <div className="mt-5 text-center">
              <button
                type="button"
                onClick={closeMagicDictionary}
                className="bg-amber-500 hover:bg-amber-600 text-white font-black text-base px-8 py-2.5 rounded-2xl shadow transition"
              >
                Got it! Back to Spelling
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl w-full mx-auto flex flex-col h-full max-h-full">
        {/* Header + Dual Star Counters */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1 shrink-0 px-1">
          <h1 className="text-xl md:text-2xl font-black text-gray-900 tracking-tight leading-none flex items-center gap-2">
            🎨 Color &amp; Toy Adventure
            <span className="hidden lg:inline-flex items-center gap-1.5 bg-white border-2 border-pink-200 text-pink-600 px-2.5 py-0.5 rounded-full text-xs font-black uppercase tracking-wider shadow-sm">
              <Palette size={13} /> Interactive English Game
            </span>
          </h1>

          <div className="flex flex-wrap items-center gap-2">
            {/* Category 1: Mastery Progress */}
            <span className="inline-flex items-center gap-1.5 bg-amber-400 text-amber-950 border-2 border-amber-500 px-3 py-0.5 rounded-full text-xs md:text-sm font-black uppercase tracking-wider shadow-sm">
              <Star size={14} className="fill-amber-950" /> Progress: {masteryStars} / {maxMasteryStars}
            </span>

            {/* Category 2: Cumulative Session Stars */}
            <span className="inline-flex items-center gap-1.5 bg-indigo-600 text-white border-2 border-indigo-700 px-3 py-0.5 rounded-full text-xs md:text-sm font-black uppercase tracking-wider shadow-sm">
              <Sparkles size={14} className="text-yellow-300" /> Total Earned: {cumulativeStars} ★
            </span>
          </div>
        </div>

        {/* Level Tabs */}
        <div className="grid grid-cols-4 gap-2 mb-1 shrink-0">
          {[
            { num: 1, title: 'Level 1', sub: 'Colors & Typing', max: 21 },
            { num: 2, title: 'Level 2', sub: 'Grammar Practice', max: 14 },
            { num: 3, title: 'Level 3', sub: 'Mix Colors', max: 6 },
            { num: 4, title: 'Level 4', sub: 'Color + Toys', max: 7 },
          ].map((lvl) => {
            const isActive = activeLevel === lvl.num;
            const isDone = completedLevels.includes(lvl.num);
            const earned = levelStars[lvl.num] || 0;
            return (
              <button
                key={lvl.num}
                type="button"
                onClick={() => setActiveLevel(lvl.num)}
                className={`px-3 py-1 rounded-2xl border-2 text-left transition-all flex flex-col justify-between ${
                  isActive
                    ? 'bg-gradient-to-br from-pink-500 to-rose-600 text-white border-pink-600 shadow-md'
                    : 'bg-white text-gray-800 border-gray-200 hover:border-pink-300 shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className={`text-xs font-black uppercase ${isActive ? 'text-pink-100' : 'text-pink-600'}`}>
                    {lvl.title}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-black px-2 py-0.5 rounded-full ${
                      isActive ? 'bg-white/20 text-yellow-200' : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    <Star size={11} className="fill-current" /> {earned}/{lvl.max}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-black text-sm md:text-base truncate">{lvl.sub}</span>
                  {isDone && (
                    <CheckCircle2 size={16} className={`shrink-0 ${isActive ? 'text-yellow-300' : 'text-emerald-500'}`} />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Card (Full-Width Kid-Friendly One-Screen Fit with Top Nav & Footer Clearance) */}
        <div className="bg-white rounded-[1.75rem] px-4 py-2 md:px-8 md:py-2.5 shadow-xl border-4 border-pink-100 flex-1 flex flex-col justify-between overflow-hidden min-h-0">
          {/* ================= LEVEL 1 ================= */}
          {activeLevel === 1 && (
            <div className="w-full h-full flex flex-col justify-between min-h-0">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b-2 border-gray-100 shrink-0">
                <div>
                  <h2 className="text-lg md:text-xl font-black text-gray-900">Level 1: Meet the Colors</h2>
                  <p className="text-xs md:text-sm font-bold text-gray-500">
                    {lvl1Mode === 'explore' && 'Tap each color card to listen and learn!'}
                    {lvl1Mode === 'listen' && `Step 1 — Listening Quiz (${lvl1QuizScore}/${COLORS.length})`}
                    {lvl1Mode === 'spell' && `Step 2 — Letter Tiles (${lvl1SpellScore}/${COLORS.length})`}
                    {lvl1Mode === 'type' && `Step 3 — Word Memory & Keyboard Typing (${lvl1TypeScore}/${COLORS.length})`}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setLvl1Mode('explore')}
                    className={`px-3 py-1 rounded-xl font-black text-xs md:text-sm transition ${
                      lvl1Mode === 'explore'
                        ? 'bg-gray-900 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Cards ({exploredColors.length}/7)
                  </button>
                  <button
                    type="button"
                    onClick={startLvl1ListenQuiz}
                    className={`px-3 py-1 rounded-xl font-black text-xs md:text-sm transition ${
                      lvl1Mode === 'listen'
                        ? 'bg-pink-600 text-white'
                        : 'bg-pink-100 text-pink-700 hover:bg-pink-200'
                    }`}
                  >
1. Listen ({lvl1QuizScore}/7)
                  </button>
                  <button
                    type="button"
                    onClick={startLvl1SpellQuiz}
                    className={`px-3 py-1 rounded-xl font-black text-xs md:text-sm transition ${
                      lvl1Mode === 'spell'
                        ? 'bg-amber-500 text-white'
                        : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                    }`}
                  >
2. Spell ({lvl1SpellScore}/7)
                  </button>
                  <button
                    type="button"
                    onClick={startLvl1TypeQuiz}
                    className={`px-3 py-1 rounded-xl font-black text-xs md:text-sm transition ${
                      lvl1Mode === 'type'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-indigo-100 text-indigo-800 hover:bg-indigo-200'
                    }`}
                  >
3. Keyboard Type ({lvl1TypeScore}/7)
                  </button>
                </div>
              </div>

              {/* Mode 1: Explore */}
              {lvl1Mode === 'explore' && (
                <div className="flex-1 flex flex-col justify-between pt-2 min-h-0">
                  <div className="grid grid-cols-4 gap-3 flex-1 min-h-0">
                    {COLORS.map((c) => {
                      const visited = exploredColors.includes(c.id);
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => handleExploreColor(c)}
                          className={`${c.bg} ${c.text} rounded-3xl py-2.5 px-3 flex flex-col items-center justify-center shadow-md hover:scale-[1.03] active:scale-95 transition-all relative border-4 border-white ring-2 ring-gray-100 h-full`}
                        >
                          {visited && (
                            <span className="absolute top-2.5 right-2.5 bg-white/90 text-emerald-600 rounded-full p-1">
                              <CheckCircle2 size={16} />
                            </span>
                          )}
                          <Volume2 size={24} className="mb-1 opacity-90" />
                          <span className="text-xl md:text-2xl font-black tracking-wide">{c.name}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-2 flex flex-col sm:flex-row items-center justify-between gap-2 bg-amber-50 px-4 py-1.5 rounded-2xl border border-amber-200 shrink-0">
                    <p className="text-xs md:text-sm font-bold text-amber-900">
                      {completedLevels.includes(1)
                        ? '🎉 Level 1 Complete! Ready for Level 2?'
                        : 'Explore all 7 colors, then complete Listen, Spell & Keyboard Typing!'}
                    </p>
                    <div className="flex gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={startLvl1ListenQuiz}
                        className="bg-pink-600 hover:bg-pink-700 text-white font-black text-xs md:text-sm px-4 py-1 rounded-xl shadow transition flex items-center gap-1.5"
                      >
                        Start Quiz <ArrowRight size={15} />
                      </button>
                      {completedLevels.includes(1) && (
                        <button
                          type="button"
                          onClick={() => setActiveLevel(2)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs md:text-sm px-4 py-1 rounded-xl shadow transition flex items-center gap-1.5"
                        >
                          Next Level <ArrowRight size={15} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Mode 2: Listening Quiz */}
              {lvl1Mode === 'listen' && (
                <div className="flex-1 flex flex-col justify-between text-center pt-1.5 min-h-0">
                  <div className="shrink-0">
                    <button
                      type="button"
                      onClick={() => speak(lvl1QuizTarget.name)}
                      className="inline-flex items-center gap-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-base px-6 py-1 rounded-2xl shadow-md mb-1 transition active:scale-95"
                    >
                      <Volume2 size={20} /> Listen &amp; Tap the Color! ({lvl1QuizScore}/{COLORS.length})
                    </button>

                    {lvl1Feedback === 'wrong' && (
                      <p className="text-rose-600 font-black text-sm">Oops! Listen again and pick the right color.</p>
                    )}
                  </div>

                  <div className="grid grid-cols-4 gap-3 flex-1 min-h-0 mt-1">
                    {COLORS.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => handleLvl1ListenAnswer(c)}
                        className={`${c.bg} h-full rounded-3xl shadow-md hover:scale-[1.03] active:scale-95 transition border-4 border-white ring-2 ring-gray-200 flex items-center justify-center`}
                        aria-label={c.name}
                      >
                        <span className="sr-only">{c.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Mode 3: Tile Spelling Quiz */}
              {lvl1Mode === 'spell' && (
                <div className="flex-1 flex flex-col justify-center items-center text-center max-w-2xl mx-auto w-full relative">
                  <div className="flex flex-col items-center mb-2">
                    <div className="flex items-center gap-3 mb-1">
                      <div
                        className={`w-24 h-24 rounded-3xl ${lvl1SpellTarget.bg} border-4 border-white shadow-lg flex items-center justify-center`}
                      >
                        <button
                          type="button"
                          onClick={() => speak(lvl1SpellTarget.name)}
                          className="bg-white/90 hover:bg-white text-gray-900 p-2.5 rounded-full shadow transition"
                          title="Listen"
                        >
                          <Volume2 size={24} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={openMagicDictionary}
                        className="inline-flex flex-col items-center justify-center gap-1 bg-amber-100 hover:bg-amber-200 text-amber-900 border-2 border-amber-400 px-3 py-2 rounded-2xl shadow-xs font-black text-xs transition hover:scale-105"
                        title="Summon Magic Dictionary"
                      >
                        <BookOpen size={20} className="text-amber-600" />
                        <span>Magic</span>
                        <span>Dictionary</span>
                      </button>
                    </div>
                    <p className="text-gray-600 font-bold text-sm">
                      Tap the letters in order to spell the color! ({lvl1SpellScore}/{COLORS.length})
                    </p>
                  </div>

                  {/* Letter Slots */}
                  <div className="flex items-center justify-center gap-2 mb-3 flex-wrap">
                    {lvl1SpellTarget.name.split('').map((_, idx) => {
                      const filled = lvl1SpellInput[idx];
                      return (
                        <div
                          key={idx}
                          className={`w-12 h-14 px-2 py-1 rounded-2xl border-b-4 flex items-center justify-center text-2xl font-black transition-all ${
                            filled
                              ? lvl1SpellFeedback === 'correct'
                                ? 'bg-emerald-500 text-white border-emerald-700'
                                : lvl1SpellFeedback === 'wrong'
                                ? 'bg-rose-500 text-white border-rose-700'
                                : 'bg-indigo-600 text-white border-indigo-800'
                              : 'bg-gray-100 border-gray-300 text-gray-400'
                          }`}
                        >
                          {filled ? filled.char : '_'}
                        </div>
                      );
                    })}
                    <button
                      type="button"
                      onClick={handleSpellBackspace}
                      disabled={lvl1SpellInput.length === 0 || lvl1SpellFeedback === 'correct'}
                      className="ml-1 p-2.5 rounded-2xl bg-gray-200 hover:bg-gray-300 disabled:opacity-40 text-gray-700 transition"
                      title="Backspace"
                    >
                      <Delete size={20} />
                    </button>
                    <button
                      type="button"
                      onClick={handleReshuffleTiles}
                      disabled={lvl1SpellFeedback === 'correct'}
                      className="p-2.5 rounded-2xl bg-gray-200 hover:bg-gray-300 disabled:opacity-40 text-gray-700 transition"
                      title="Shuffle Letters"
                    >
                      <RotateCcw size={20} />
                    </button>
                  </div>

                  {lvl1SpellFeedback === 'wrong' && (
                    <p className="text-rose-600 font-black text-sm mb-2">
                      Try again! Put the letters in the right order.
                    </p>
                  )}

                  {/* Scrambled Letter Tiles */}
                  <div className="flex flex-wrap justify-center gap-2.5">
                    {lvl1SpellPool.map((tile) => (
                      <button
                        key={tile.id}
                        type="button"
                        disabled={tile.used}
                        onClick={() => handleSpellLetterClick(tile)}
                        className={`w-14 h-14 px-3 py-2 rounded-2xl font-black text-2xl shadow-md border-b-4 transition-all ${
                          tile.used
                            ? 'bg-gray-100 text-gray-300 border-gray-200 cursor-not-allowed scale-95'
                            : 'bg-amber-400 hover:bg-amber-300 text-amber-950 border-amber-600 hover:-translate-y-0.5 active:translate-y-0'
                        }`}
                      >
                        {tile.char}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Mode 4: Word Memorization & Direct Underline Keyboard Typing */}
              {lvl1Mode === 'type' && (
                <div className="flex-1 flex flex-col justify-center items-center text-center max-w-xl mx-auto w-full">
                  <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-3.5 py-0.5 rounded-full text-xs md:text-sm font-black uppercase tracking-wider mb-2">
                    <Keyboard size={15} /> Type directly on the underlines ({lvl1TypeScore}/{COLORS.length})
                  </div>

                  <div className="flex flex-col items-center mb-2">
                    <div className="flex items-center gap-3 mb-1">
                      <div
                        className={`w-24 h-24 rounded-3xl ${lvl1TypeTarget.bg} border-4 border-white shadow-lg flex items-center justify-center`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            speak(lvl1TypeTarget.name);
                            if (typingInputRef.current) typingInputRef.current.focus();
                          }}
                          className="bg-white/90 hover:bg-white text-gray-900 p-2.5 rounded-full shadow transition"
                          title="Listen again"
                        >
                          <Volume2 size={24} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={openMagicDictionary}
                        className="inline-flex flex-col items-center justify-center gap-1 bg-amber-100 hover:bg-amber-200 text-amber-900 border-2 border-amber-400 px-3 py-2 rounded-2xl shadow-xs font-black text-xs transition hover:scale-105"
                        title="Summon Magic Dictionary"
                      >
                        <BookOpen size={20} className="text-amber-600" />
                        <span>Magic</span>
                        <span>Dictionary</span>
                      </button>
                    </div>
                    <p className="text-gray-600 font-bold text-sm">
                      Tap the underlines below and type the color word!
                    </p>
                  </div>

                  <form onSubmit={handleTypeSubmit} className="flex flex-col items-center gap-3">
                    {/* Interactive Direct-Typing Underline Slots */}
                    <div
                      onClick={() => typingInputRef.current && typingInputRef.current.focus()}
                      className="relative flex items-center justify-center gap-2.5 py-1 px-4 rounded-2xl cursor-text select-none"
                    >
                      <input
                        ref={typingInputRef}
                        type="text"
                        maxLength={lvl1TypeTarget.name.length}
                        value={lvl1TypedText}
                        disabled={lvl1TypeFeedback === 'correct'}
                        onChange={handleDirectUnderlineInput}
                        onKeyDown={handleDirectUnderlineKeyDown}
                        autoComplete="off"
                        autoCapitalize="none"
                        spellCheck="false"
                        aria-label="Type the color letters"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-text"
                      />

                      {lvl1TypeTarget.name.split('').map((_, idx) => {
                        const typedChar = lvl1TypedText[idx];
                        const isCursor =
                          lvl1TypeFeedback !== 'correct' && idx === lvl1TypedText.length;
                        return (
                          <div
                            key={idx}
                            className={`w-12 h-14 border-b-4 flex items-center justify-center text-3xl font-black transition-all ${
                              lvl1TypeFeedback === 'correct'
                                ? 'border-emerald-500 text-emerald-600'
                                : lvl1TypeFeedback === 'wrong'
                                ? 'border-rose-500 text-rose-600'
                                : typedChar
                                ? 'border-indigo-600 text-indigo-700'
                                : isCursor
                                ? 'border-pink-500 text-pink-500'
                                : 'border-gray-400 text-transparent'
                            }`}
                          >
                            {typedChar || (isCursor ? '|' : '_')}
                          </div>
                        );
                      })}
                    </div>

                    {lvl1TypeFeedback === 'wrong' && (
                      <p className="text-rose-600 font-black text-sm">
                        Not quite! Check your spelling and try again.
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={!lvl1TypedText.trim() || lvl1TypeFeedback === 'correct'}
                      className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white font-black text-base px-8 py-2 rounded-2xl shadow-md transition inline-flex items-center gap-2"
                    >
                      Check Answer <ArrowRight size={18} />
                    </button>
                  </form>
                </div>
              )}
            </div>
          )}

          {/* ================= LEVEL 2 (Separated Sub-Stages) ================= */}
          {activeLevel === 2 && (
            <div className="text-center w-full h-full flex flex-col justify-between min-h-0">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b-2 border-gray-100 text-left shrink-0">
                <div>
                  <h2 className="text-lg md:text-xl font-black text-gray-900">Level 2: Grammar Practice</h2>
                  <p className="text-xs md:text-sm font-bold text-gray-500">
                    {lvl2SubMode === 'fill'
                      ? 'Part 1: Answer "What color is it?"'
                      : 'Part 2: Unscramble the Question & Answer!'}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={startLevel2Fill}
                    className={`px-3.5 py-1 rounded-xl font-black text-xs md:text-sm transition ${
                      lvl2SubMode === 'fill'
                        ? 'bg-pink-600 text-white'
                        : 'bg-pink-100 text-pink-700 hover:bg-pink-200'
                    }`}
                  >
                    Part 1: Answer ({lvl2FillDoneCount}/{COLORS.length})
                  </button>
                  <button
                    type="button"
                    onClick={startLevel2Unscramble}
                    className={`px-3.5 py-1 rounded-xl font-black text-xs md:text-sm transition ${
                      lvl2SubMode === 'unscramble'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
                    }`}
                  >
                    Part 2: Unscramble ({lvl2UnscrambleDoneCount}/{COLORS.length})
                  </button>
                </div>
              </div>

              {/* Part 1: Fill in the blank ("What color is it? -> It's ___.") */}
              {lvl2SubMode === 'fill' && (
                <div className="flex-1 flex flex-col justify-between pt-1.5 min-h-0">
                  <div>
                    <span className="bg-pink-100 text-pink-700 font-black text-xs px-3 py-0.5 rounded-full">
                      Question {lvl2FillIndex + 1} / {lvl2FillQuestions.length || COLORS.length}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-6 my-1">
                    <div
                      className={`w-24 h-24 rounded-3xl ${currentLvl2FillColor.bg} shadow-lg border-4 border-white ring-2 ring-gray-100 transition-all shrink-0`}
                    />

                    <div className="flex flex-col items-center sm:items-start gap-2">
                      <button
                        type="button"
                        onClick={() => speak('What color is it?')}
                        className="inline-flex items-center gap-2 bg-gray-900 text-white px-5 py-1.5 rounded-full font-black text-base shadow hover:bg-gray-800 transition"
                      >
                        <Volume2 size={18} /> What color is it?
                      </button>

                      <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl py-2 px-6">
                        <p className="text-2xl md:text-3xl font-black text-gray-900">
                          It&apos;s{' '}
                          <span className="inline-block min-w-[120px] border-b-4 border-pink-500 text-pink-600 px-2">
                            ___
                          </span>
                          .
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-2.5 max-w-4xl mx-auto w-full">
                    {COLORS.map((c) => {
                      const isPicked = lvl2Selected === c.id;
                      return (
                        <button
                          key={c.id}
                          type="button"
                          disabled={lvl2IsCorrect}
                          onClick={() => handleLvl2FillSelect(c)}
                          className={`py-2.5 px-3 rounded-2xl font-black text-base md:text-lg border-2 transition ${
                            isPicked && lvl2IsCorrect
                              ? 'bg-emerald-500 text-white border-emerald-600 shadow'
                              : isPicked
                              ? 'bg-rose-100 text-rose-700 border-rose-400'
                              : 'bg-white text-gray-800 border-gray-200 hover:border-pink-400'
                          }`}
                        >
                          {c.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Part 2: Sentence Unscramble with Underline Slots per Word */}
              {lvl2SubMode === 'unscramble' && (
                <div className="flex-1 flex flex-col justify-between pt-1.5 min-h-0">
                  {lvl2UnscrambleQuestions.length === 0 ? (
                    <button
                      type="button"
                      onClick={startLevel2Unscramble}
                      className="bg-indigo-600 text-white font-black px-6 py-3 rounded-2xl text-base m-auto"
                    >
                      Start Part 2
                    </button>
                  ) : (
                    <>
                      <div>
                        <span className="bg-indigo-100 text-indigo-700 font-black text-xs px-3 py-0.5 rounded-full">
                          Sentence {lvl2UnscrambleIndex + 1} / {lvl2UnscrambleQuestions.length}
                        </span>
                      </div>

                      <div className="flex flex-col sm:flex-row items-center justify-center gap-6 my-1">
                        <div
                          className={`w-24 h-24 rounded-3xl ${currentLvl2UnscrambleQ.color.bg} shadow-lg border-4 border-white ring-2 ring-gray-100 transition-all shrink-0`}
                        />
                        <div className="flex flex-col items-center sm:items-start gap-1.5">
                          <button
                            type="button"
                            onClick={() => speak(currentLvl2UnscrambleQ.targetSentence)}
                            className="inline-flex items-center gap-2 bg-gray-900 text-white px-5 py-1.5 rounded-full font-black text-base shadow hover:bg-gray-800 transition"
                          >
                            <Volume2 size={18} /> Listen to the Sentence
                          </button>
                          <p className="text-xs md:text-sm font-black uppercase tracking-wider text-indigo-500">
                            {currentLvl2UnscrambleQ.hintLabel}
                          </p>
                        </div>
                      </div>

                      {/* Underline Slots for Each Word in the Sentence */}
                      <div className="bg-indigo-50 border-2 border-indigo-200 rounded-2xl py-3 px-5 max-w-3xl mx-auto w-full flex items-center justify-center gap-3.5 flex-wrap">
                        {currentLvl2UnscrambleQ.tokens.map((_, idx) => {
                          const placedTok = lvl2UnscrambleChosen[idx];
                          const isNextSlot =
                            lvl2UnscrambleFeedback !== 'correct' &&
                            idx === lvl2UnscrambleChosen.length;
                          return (
                            <div
                              key={idx}
                              className={`min-w-[100px] h-12 px-3.5 py-1 border-b-4 flex items-center justify-center text-xl font-black transition-all ${
                                placedTok
                                  ? lvl2UnscrambleFeedback === 'correct'
                                    ? 'border-emerald-500 text-emerald-700 bg-emerald-100/70 rounded-t-xl'
                                    : lvl2UnscrambleFeedback === 'wrong'
                                    ? 'border-rose-500 text-rose-700 bg-rose-100/70 rounded-t-xl'
                                    : 'border-indigo-600 text-indigo-800 bg-white rounded-t-xl shadow-sm'
                                  : isNextSlot
                                  ? 'border-pink-500 text-pink-400'
                                  : 'border-indigo-300 text-transparent'
                              }`}
                            >
                              {placedTok ? placedTok.word : isNextSlot ? '___' : '___'}
                            </div>
                          );
                        })}

                        {lvl2UnscrambleChosen.length > 0 &&
                          lvl2UnscrambleFeedback !== 'correct' && (
                            <button
                              type="button"
                              onClick={handleLvl2TokenUndo}
                              className="ml-2 p-2 rounded-xl bg-white border border-indigo-200 text-indigo-700 hover:bg-indigo-100 transition"
                              title="Undo last word"
                            >
                              <Delete size={18} />
                            </button>
                          )}
                      </div>

                      {lvl2UnscrambleFeedback === 'wrong' && (
                        <p className="text-rose-600 font-black text-sm">
                          Not quite! Try putting the words in the right order.
                        </p>
                      )}

                      <div className="flex flex-wrap justify-center gap-3 pb-1">
                        {lvl2UnscramblePool.map((tok) => (
                          <button
                            key={tok.id}
                            type="button"
                            disabled={tok.used || lvl2UnscrambleFeedback === 'correct'}
                            onClick={() => handleLvl2TokenPick(tok)}
                            className={`px-5 py-2 rounded-2xl font-black text-xl border-b-4 shadow transition ${
                              tok.used
                                ? 'bg-gray-100 text-gray-300 border-gray-200 cursor-not-allowed'
                                : 'bg-amber-400 hover:bg-amber-300 text-amber-950 border-amber-600 hover:-translate-y-0.5'
                            }`}
                          >
                            {tok.word}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          )}

          {/* ================= LEVEL 3 ================= */}
          {activeLevel === 3 && (
            <div className="text-center w-full h-full flex flex-col justify-between min-h-0">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b-2 border-gray-100 text-left shrink-0">
                <div>
                  <h2 className="text-lg md:text-xl font-black text-gray-900">Level 3: Color Mixing Lab</h2>
                  <p className="text-xs md:text-sm font-bold text-gray-500">
                    {lvl3SubMode === 'mix'
                      ? 'Part 1: Mix two primary colors to see the result!'
                      : 'Part 2: Pick two colors that make the target color!'}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setLvl3SubMode('mix')}
                    className={`px-3.5 py-1 rounded-xl font-black text-xs md:text-sm transition ${
                      lvl3SubMode === 'mix'
                        ? 'bg-purple-600 text-white'
                        : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                    }`}
                  >
                    Part 1: Mix ({mixedFound.length}/3)
                  </button>
                  <button
                    type="button"
                    onClick={startLevel3Reverse}
                    className={`px-3.5 py-1 rounded-xl font-black text-xs md:text-sm transition ${
                      lvl3SubMode === 'reverse'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
                    }`}
                  >
                    Part 2: Match Recipe ({revSolvedList.length}/3)
                  </button>
                </div>
              </div>

              {/* Stage 1: Mix two colors -> Result */}
              {lvl3SubMode === 'mix' && (
                <div className="flex-1 flex flex-col justify-between pt-1.5 min-h-0">
                  <div className="flex items-center justify-center gap-4 sm:gap-6 my-1">
                    <div
                      className={`w-24 h-24 rounded-3xl border-4 border-dashed flex items-center justify-center font-black text-lg shadow-inner ${
                        mixSlot1
                          ? `${COLORS.find((c) => c.id === mixSlot1)?.bg} text-white border-white`
                          : 'bg-gray-50 border-gray-300 text-gray-400'
                      }`}
                    >
                      {mixSlot1 || '?'}
                    </div>

                    <span className="text-2xl font-black text-gray-400">+</span>

                    <div
                      className={`w-24 h-24 rounded-3xl border-4 border-dashed flex items-center justify-center font-black text-lg shadow-inner ${
                        mixSlot2
                          ? `${COLORS.find((c) => c.id === mixSlot2)?.bg} text-white border-white`
                          : 'bg-gray-50 border-gray-300 text-gray-400'
                      }`}
                    >
                      {mixSlot2 || '?'}
                    </div>

                    <span className="text-2xl font-black text-gray-400">=</span>

                    <div
                      className={`w-26 h-26 rounded-3xl border-4 flex flex-col items-center justify-center font-black text-xl shadow-md transition-all ${
                        currentMixResult
                          ? `${COLORS.find((c) => c.id === currentMixResult.result)?.bg} text-white border-white scale-105`
                          : 'bg-gray-100 border-gray-200 text-gray-400'
                      }`}
                    >
                      {currentMixResult ? (
                        <>
                          <Sparkles size={18} className="mb-0.5" />
                          {currentMixResult.result}
                        </>
                      ) : (
                        '?'
                      )}
                    </div>
                  </div>

                  <p className="text-sm md:text-base font-black text-indigo-700 min-h-[20px]">{mixMessage}</p>

                  <div className="flex justify-center gap-3.5 my-1">
                    {primaryColors.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => handlePickMixColor(c.id)}
                        className={`${c.bg} ${c.text} px-7 py-2.5 rounded-2xl font-black text-lg shadow hover:scale-105 active:scale-95 transition border-4 border-white ring-2 ring-gray-200`}
                      >
                        {c.name}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={resetMixSlots}
                      className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2.5 rounded-2xl font-black text-sm flex items-center gap-1.5 transition"
                    >
                      <RotateCcw size={15} /> Clear
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-3 max-w-4xl mx-auto w-full">
                    {MIX_RECIPES.map((r) => {
                      const unlocked = mixedFound.includes(r.id);
                      const resObj = COLORS.find((c) => c.id === r.result);
                      return (
                        <div
                          key={r.id}
                          className={`p-2 rounded-2xl border-2 font-black text-xs md:text-sm flex items-center justify-center gap-2 ${
                            unlocked
                              ? `${resObj?.bg} text-white border-white shadow`
                              : 'bg-gray-50 text-gray-400 border-gray-200'
                          }`}
                        >
                          {unlocked ? <CheckCircle2 size={16} /> : null}
                          <span>{unlocked ? r.label : '??? + ??? = ???'}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Stage 2: Given Result -> Pick Two Primary Colors */}
              {lvl3SubMode === 'reverse' && (
                <div className="flex-1 flex flex-col justify-between pt-1.5 min-h-0">
                  {revRecipes.length === 0 ? (
                    <button
                      type="button"
                      onClick={startLevel3Reverse}
                      className="bg-indigo-600 text-white font-black px-6 py-3 rounded-2xl text-base m-auto"
                    >
                      Start Part 2
                    </button>
                  ) : (
                    <>
                      <div>
                        <span className="bg-indigo-100 text-indigo-700 font-black text-xs px-3 py-0.5 rounded-full">
                          Target {revIndex + 1} / {revRecipes.length}
                        </span>
                      </div>

                      {/* Target Result Shown First */}
                      <div className="flex flex-col items-center">
                        <p className="text-xs font-black uppercase tracking-wider text-gray-500 mb-0.5">
                          Goal Color
                        </p>
                        <div
                          className={`w-24 h-24 px-4 py-2 rounded-3xl ${
                            COLORS.find((c) => c.id === currentRevRecipe.result)?.bg
                          } text-white border-4 border-white shadow-md flex flex-col items-center justify-center`}
                        >
                          <Sparkles size={18} className="mb-0.5" />
                          <span className="text-xl font-black">{currentRevRecipe.result}</span>
                        </div>
                      </div>

                      {/* Two Slots to Fill */}
                      <div className="flex items-center justify-center gap-4 my-1">
                        <div
                          className={`w-22 h-22 rounded-3xl border-4 border-dashed flex items-center justify-center font-black text-lg ${
                            revSlot1
                              ? `${COLORS.find((c) => c.id === revSlot1)?.bg} text-white border-white shadow`
                              : 'bg-gray-50 border-gray-300 text-gray-400'
                          }`}
                        >
                          {revSlot1 || '?'}
                        </div>

                        <span className="text-2xl font-black text-gray-400">+</span>

                        <div
                          className={`w-22 h-22 rounded-3xl border-4 border-dashed flex items-center justify-center font-black text-lg ${
                            revSlot2
                              ? `${COLORS.find((c) => c.id === revSlot2)?.bg} text-white border-white shadow`
                              : 'bg-gray-50 border-gray-300 text-gray-400'
                          }`}
                        >
                          {revSlot2 || '?'}
                        </div>

                        <span className="text-2xl font-black text-gray-400">=</span>

                        <div
                          className={`w-22 h-22 rounded-3xl border-4 border-white flex items-center justify-center font-black text-lg text-white shadow ${
                            COLORS.find((c) => c.id === currentRevRecipe.result)?.bg
                          }`}
                        >
                          {currentRevRecipe.result}
                        </div>
                      </div>

                      {revFeedback === 'wrong' && (
                        <p className="text-rose-600 font-black text-sm">
                          Oops! Those two colors don&apos;t make {currentRevRecipe.result}.
                        </p>
                      )}
                      {revFeedback === 'same' && (
                        <p className="text-amber-600 font-black text-sm">
                          Pick a different second color!
                        </p>
                      )}

                      <div className="flex justify-center gap-3.5 pb-1">
                        {primaryColors.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => handlePickRevColor(c.id)}
                            className={`${c.bg} ${c.text} px-7 py-2.5 rounded-2xl font-black text-lg shadow hover:scale-105 active:scale-95 transition border-4 border-white ring-2 ring-gray-200`}
                          >
                            {c.name}
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={resetRevSlots}
                          className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2.5 rounded-2xl font-black text-sm flex items-center gap-1.5 transition"
                        >
                          <RotateCcw size={15} /> Clear
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          )}

          {/* ================= LEVEL 4 ================= */}
          {activeLevel === 4 && (
            <div className="text-center w-full h-full flex flex-col justify-between min-h-0">
              <div className="flex items-center justify-between pb-1 border-b-2 border-gray-100 text-left shrink-0">
                <div>
                  <h2 className="text-lg md:text-xl font-black text-gray-900">Level 4: Toy Shop Q&amp;A</h2>
                  <p className="text-xs font-bold text-gray-500">Pick BOTH the color and the toy name!</p>
                </div>
                <span className="bg-sky-100 text-sky-700 font-black text-xs px-3 py-0.5 rounded-full">
                  Toy {lvl4Index + 1} / {lvl4Questions.length || COLORS.length}
                </span>
              </div>

              {lvl4Feedback === 'finished' ? (
                <div className="my-auto py-4">
                  <Trophy size={56} className="mx-auto text-yellow-400 mb-2" />
                  <h3 className="text-3xl font-black text-gray-900 mb-1">Congratulations!</h3>
                  <p className="text-gray-600 font-bold text-base mb-1">
                    Progress Stars: {masteryStars} / {maxMasteryStars}
                  </p>
                  <p className="text-indigo-600 font-black text-base mb-4">
                    Total Earned Stars: {cumulativeStars} ★
                  </p>
                  <button
                    type="button"
                    onClick={startLevel4}
                    className="bg-pink-600 hover:bg-pink-700 text-white font-black text-base px-8 py-2.5 rounded-2xl shadow transition inline-flex items-center gap-2"
                  >
                    <RotateCcw size={18} /> Play Level 4 Again
                  </button>
                </div>
              ) : (
                <>
                  {/* Top Row: Toy Illustration + Sentence Preview Side-by-Side */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-5 my-1 shrink-0">
                    <div className="bg-gradient-to-b from-sky-50 to-indigo-50 border-2 border-sky-100 rounded-2xl p-1.5 shrink-0">
                      <ToyIllustration
                        toyId={currentLvl4Q.toy.id}
                        hexColor={currentLvl4Q.color.hex}
                      />
                    </div>

                    <div className="flex flex-col items-center sm:items-start gap-1.5">
                      <button
                        type="button"
                        onClick={() => speak('What is it?')}
                        className="inline-flex items-center gap-2 bg-gray-900 text-white px-4 py-1 rounded-full font-black text-sm shadow hover:bg-gray-800 transition"
                      >
                        <Volume2 size={16} /> What is it?
                      </button>

                      <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl py-1.5 px-5">
                        <p className="text-xl md:text-2xl font-black text-gray-900">
                          It&apos;s a{' '}
                          <span className="inline-block min-w-[95px] border-b-4 border-pink-500 text-pink-600 px-1">
                            {lvl4ChosenColor || '___'}
                          </span>{' '}
                          <span className="inline-block min-w-[95px] border-b-4 border-sky-500 text-sky-600 px-1">
                            {lvl4ChosenToy || '___'}
                          </span>
                          .
                        </p>
                      </div>

                      {lvl4Feedback === 'wrong' && (
                        <p className="text-rose-600 font-black text-xs md:text-sm">
                          Not quite! Check both the color and the toy.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Two Columns: Step 1 Color (3 cols so all 7 fit compactly), Step 2 Toy */}
                  <div className="grid grid-cols-2 gap-3 text-left shrink-0">
                    <div className="bg-pink-50/60 p-2.5 rounded-2xl border border-pink-100">
                      <p className="text-xs font-black uppercase tracking-wider text-pink-600 mb-1">
                        Step 1: Choose the Color
                      </p>
                      <div className="grid grid-cols-3 gap-1.5">
                        {COLORS.map((c) => {
                          const active = lvl4ChosenColor === c.id;
                          return (
                            <button
                              key={c.id}
                              type="button"
                              disabled={lvl4Solved}
                              onClick={() => handleLvl4ColorPick(c.id)}
                              className={`py-1.5 px-2 rounded-xl font-black text-xs md:text-sm border-2 transition flex items-center gap-1.5 ${
                                active
                                  ? 'bg-pink-600 text-white border-pink-700 shadow'
                                  : 'bg-white text-gray-800 border-gray-200 hover:border-pink-400'
                              }`}
                            >
                              <span
                                className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                                style={{ backgroundColor: c.hex }}
                              />
                              <span className="truncate">{c.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="bg-sky-50/60 p-2.5 rounded-2xl border border-sky-100">
                      <p className="text-xs font-black uppercase tracking-wider text-sky-600 mb-1">
                        Step 2: Choose the Toy
                      </p>
                      <div className="grid grid-cols-2 gap-1.5">
                        {TOYS.map((t) => {
                          const active = lvl4ChosenToy === t.id;
                          return (
                            <button
                              key={t.id}
                              type="button"
                              disabled={lvl4Solved}
                              onClick={() => handleLvl4ToyPick(t.id)}
                              className={`py-1.5 px-3 rounded-xl font-black text-xs md:text-sm border-2 transition ${
                                active
                                  ? 'bg-sky-600 text-white border-sky-700 shadow'
                                  : 'bg-white text-gray-800 border-gray-200 hover:border-sky-400'
                              }`}
                            >
                              {t.name}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}