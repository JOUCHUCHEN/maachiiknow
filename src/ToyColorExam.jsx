import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Volume2,
  Clock,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Award,
  Mic,
  PenTool,
  Headphones,
  Play,
  Pause,
  Delete,
  Printer,
  Download,
  ChevronRight
} from 'lucide-react';

// ==========================================
// 共用資料與 SVG 圖示（對應三個教材頁面）
// ==========================================
const AUDIO_MAP = {
  ball: '/1304-ball.mp3',
  doll: '/1304-doll.mp3',
  robot: '/1304-robot.mp3',
  kite: '/1304-kite.mp3',
  'yo-yo': '/1304-yoyo.mp3',
  car: '/1304-car.mp3',
  yellow: '/1304-yellow.mp3',
  pink: '/1304-pink.mp3',
  red: '/1304-red.mp3',
  green: '/1304-green.mp3',
  blue: '/1304-blue.mp3',
  purple: '/1304-purple.mp3',
  orange: '/178-orange.mp3',
  this: "/178-what's this.mp3",
  that: "/178-what's that.mp3"
};

const COLOR_HEX = {
  red: '#EF4444',
  yellow: '#FACC15',
  blue: '#3B82F6',
  green: '#22C55E',
  orange: '#F97316',
  purple: '#A855F7',
  pink: '#F472B6'
};

const TOY_LIST = ['ball', 'doll', 'car', 'kite', 'robot', 'yo-yo'];

// 固定順序的 15 個 Phonics 加分單字（3×5 排列）
const PHONICS_BONUS_WORDS = [
  { id: 'p1', word: 'pig', zh: '豬', emoji: '🐷', options: ['pig', 'pan', 'wig'] },
  { id: 'p2', word: 'pan', zh: '平底鍋', emoji: '🍳', options: ['pig', 'pan', 'van'] },
  { id: 'p3', word: 'queen', zh: '皇后', emoji: '👑', options: ['quiz', 'queen', 'rabbit'] },
  { id: 'p4', word: 'quiz', zh: '測驗', emoji: '❓', options: ['queen', 'quiz', 'zip'] },
  { id: 'p5', word: 'rabbit', zh: '兔子', emoji: '🐰', options: ['rabbit', 'robot', 'red'] },
  { id: 'p6', word: 'seven', zh: '七', emoji: '7️⃣', options: ['six', 'seven', 'sun'] },
  { id: 'p7', word: 'sun', zh: '太陽', emoji: '☀️', options: ['six', 'sun', 'ten'] },
  { id: 'p8', word: 'top', zh: '陀螺／頂端', emoji: '🔝', options: ['ten', 'top', 'up'] },
  { id: 'p9', word: 'ten', zh: '十', emoji: '🔟', options: ['top', 'ten', 'vest'] },
  { id: 'p10', word: 'umbrella', zh: '雨傘', emoji: '☂️', options: ['up', 'umbrella', 'van'] },
  { id: 'p11', word: 'up', zh: '向上', emoji: '⬆️', options: ['up', 'umbrella', 'top'] },
  { id: 'p12', word: 'vest', zh: '背心', emoji: '🦺', options: ['van', 'vest', 'watch'] },
  { id: 'p13', word: 'van', zh: '廂型車', emoji: '🚐', options: ['vest', 'van', 'pan'] },
  { id: 'p14', word: 'watch', zh: '手錶', emoji: '⌚', options: ['wig', 'watch', 'vest'] },
  { id: 'p15', word: 'wig', zh: '假髮', emoji: '💇', options: ['watch', 'wig', 'pig'] }
];

function ToySVG({ toyId, hexColor = '#38BDF8', className = 'w-20 h-20' }) {
  switch (toyId) {
    case 'yo-yo':
      return (
        <svg viewBox="0 0 160 160" className={className}>
          <path d="M80 15 Q95 45 80 75" fill="none" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" strokeDasharray="6 4" />
          <circle cx="80" cy="100" r="42" fill={hexColor} stroke="#1E293B" strokeWidth="5" />
          <circle cx="80" cy="100" r="24" fill="white" fillOpacity="0.35" />
          <circle cx="80" cy="100" r="10" fill="#1E293B" />
        </svg>
      );
    case 'ball':
      return (
        <svg viewBox="0 0 160 160" className={className}>
          <circle cx="80" cy="80" r="56" fill={hexColor} stroke="#1E293B" strokeWidth="5" />
          <path d="M35 50 Q80 80 125 50" fill="none" stroke="white" strokeWidth="6" strokeOpacity="0.7" />
          <path d="M35 110 Q80 80 125 110" fill="none" stroke="white" strokeWidth="6" strokeOpacity="0.7" />
          <circle cx="62" cy="58" r="8" fill="white" fillOpacity="0.6" />
        </svg>
      );
    case 'doll':
      return (
        <svg viewBox="0 0 160 160" className={className}>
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
        <svg viewBox="0 0 160 160" className={className}>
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
        <svg viewBox="0 0 160 160" className={className}>
          <polygon points="80,18 128,68 80,118 32,68" fill={hexColor} stroke="#1E293B" strokeWidth="5" strokeLinejoin="round" />
          <line x1="80" y1="18" x2="80" y2="118" stroke="#1E293B" strokeWidth="3" />
          <line x1="32" y1="68" x2="128" y2="68" stroke="#1E293B" strokeWidth="3" />
          <path d="M80 118 Q65 135 85 148" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 160 160" className={className}>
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

// ==========================================
// 考題題庫定義（全部固定順序，不隨機變動）
// ==========================================
const WRITTEN_SPELL = [
  { id: 's1', zh: '機器人', emoji: '🤖', answer: 'robot' },
  { id: 's2', zh: '溜溜球', emoji: '🪀', answer: 'yo-yo' },
  { id: 's3', zh: '風箏', emoji: '🪁', answer: 'kite' },
  { id: 's4', zh: '紫色', emoji: '🟣', answer: 'purple' },
  { id: 's5', zh: '橘色', emoji: '🟠', answer: 'orange' },
  { id: 's6', zh: '黃色', emoji: '🟡', answer: 'yellow' }
];

const WRITTEN_CHOICE = [
  {
    id: 'c1',
    prompt: '👉 遠處架上 Far（玩具車）',
    options: [
      { key: 'A', text: "What's this? It's a car." },
      { key: 'B', text: "What's that? It's a car." },
      { key: 'C', text: "What's this? It's a kite." }
    ],
    answer: 'B'
  },
  {
    id: 'c2',
    prompt: '👇 近處手邊 Near（洋娃娃）',
    options: [
      { key: 'A', text: "What's that? It's a doll." },
      { key: 'B', text: "What's this? It's a ball." },
      { key: 'C', text: "What's this? It's a doll." }
    ],
    answer: 'C'
  },
  {
    id: 'c3',
    prompt: 'A: What color is it?  B: ____________ （粉紅色）',
    options: [
      { key: 'A', text: "It's a pink." },
      { key: 'B', text: "It's pink." },
      { key: 'C', text: "It's pink doll." }
    ],
    answer: 'B'
  },
  {
    id: 'c4',
    prompt: 'A: What is it?  B: ____________ （一顆藍色的球）',
    options: [
      { key: 'A', text: "It's a ball blue." },
      { key: 'B', text: "It's blue ball." },
      { key: 'C', text: "It's a blue ball." }
    ],
    answer: 'C'
  }
];

const WRITTEN_MIX = [
  { id: 'm1', left: 'red', right: 'yellow', result: '', answer: 'orange', blank: 'result' },
  { id: 'm2', left: 'yellow', right: 'blue', result: '', answer: 'green', blank: 'result' },
  { id: 'm3', left: '', right: 'blue', result: 'purple', answer: 'red', blank: 'left' },
  { id: 'm4', left: 'red', right: '', result: 'orange', answer: 'yellow', blank: 'right' }
];

const WRITTEN_UNSCRAMBLE = [
  { id: 'u1', pool: ['is', 'What', 'it?', 'color'], answer: 'What color is it?' },
  { id: 'u2', pool: ['that', "What's", '?', "It's", 'a', 'robot', '.'], answer: "What's that ? It's a robot ." },
  { id: 'u3', pool: ['green.', "It's"], answer: "It's green." },
  { id: 'u4', pool: ['yellow', 'a', 'kite.', "It's"], answer: "It's a yellow kite." }
];

const LISTEN_CIRCLE = [
  { id: 'l1', audioKey: 'doll', options: ['ball', 'doll', 'car'], answer: 'doll' },
  { id: 'l2', audioKey: 'kite', options: ['kite', 'car', 'robot'], answer: 'kite' },
  { id: 'l3', audioKey: 'green', options: ['red', 'blue', 'green'], answer: 'green' },
  { id: 'l4', audioKey: 'purple', options: ['pink', 'purple', 'yellow'], answer: 'purple' },
  { id: 'l5', audioKey: 'yo-yo', options: ['yo-yo', 'robot', 'doll'], answer: 'yo-yo' },
  { id: 'l6', audioKey: 'orange', options: ['orange', 'green', 'yellow'], answer: 'orange' }
];

const LISTEN_DIST = [
  { id: 'ld1', script: "What's this? It's a ball.", distAns: 'near', toyAns: 'ball' },
  { id: 'ld2', script: "What's that? It's a robot.", distAns: 'far', toyAns: 'robot' },
  { id: 'ld3', script: "What's that? It's a car.", distAns: 'far', toyAns: 'car' }
];

const LISTEN_COMBO = [
  { id: 'lc1', script: "What is it? It's a pink doll.", colorAns: 'pink', toyAns: 'doll' },
  { id: 'lc2', script: "What is it? It's a blue kite.", colorAns: 'blue', toyAns: 'kite' },
  { id: 'lc3', script: "What is it? It's a yellow yo-yo.", colorAns: 'yellow', toyAns: 'yo-yo' }
];

const SECTION_TIMES = {
  written: 40 * 60,
  listening: 20 * 60,
  speaking: 10 * 60
};

export default function ToyColorExam() {
  const [section, setSection] = useState('written'); // 'written' | 'listening' | 'speaking'
  const [studentName, setStudentName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // 計時器
  const [timers, setTimers] = useState({ ...SECTION_TIMES });
  const [timerRunning, setTimerRunning] = useState(false);

  // 筆試答案狀態
  const [spellAns, setSpellAns] = useState({});
  const [choiceAns, setChoiceAns] = useState({});
  const [mixAns, setMixAns] = useState({});
  const [unscrambleAns, setUnscrambleAns] = useState({ u1: [], u2: [], u3: [], u4: [] });
  const [bonusWrittenAns, setBonusWrittenAns] = useState({});

  // 聽力答案狀態
  const [listenCircleAns, setListenCircleAns] = useState({});
  const [listenDistAns, setListenDistAns] = useState({});
  const [listenComboAns, setListenComboAns] = useState({});
  const [bonusListenAns, setBonusListenAns] = useState({});

  // 口試教師評分狀態（總分 20）
  const [speakTask1, setSpeakTask1] = useState({}); // 6 words, 1 pt each
  const [speakTask2, setSpeakTask2] = useState({ q1: 0, q2: 0 }); // 4 pts each (max 8)
  const [speakTask3, setSpeakTask3] = useState({ q1: 0, q2: 0 }); // 3 pts each (max 6)
  const [recordingWord, setRecordingWord] = useState(null);

  const audioRef = useRef(null);

  // 倒數計時 effect
  useEffect(() => {
    if (!timerRunning || submitted) return;
    const id = setInterval(() => {
      setTimers((prev) => ({
        ...prev,
        [section]: Math.max(0, prev[section] - 1)
      }));
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning, section, submitted]);

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // 語音播放（優先 MP3，失敗則使用 Web Speech API 0.82x）
  const speakTTS = useCallback((text) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = 0.82;
    const voices = window.speechSynthesis.getVoices();
    const female =
      voices.find((v) => v.lang.startsWith('en') && /female|samantha|victoria|karen|zira|aria|jenny|google us/i.test(v.name)) ||
      voices.find((v) => v.lang.startsWith('en'));
    if (female) u.voice = female;
    window.speechSynthesis.speak(u);
  }, []);

  const playAudio = useCallback(
    (keyOrText) => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();

      const mp3 = AUDIO_MAP[keyOrText];
      if (mp3) {
        const audio = new Audio(mp3);
        audioRef.current = audio;
        audio.play().catch(() => speakTTS(keyOrText));
      } else {
        speakTTS(keyOrText);
      }
    },
    [speakTTS]
  );

  // 口試 Task 1 麥克風輔助辨識
  const checkPronunciation = (word) => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      alert('目前瀏覽器不支援語音辨識，請由老師直接評分。');
      return;
    }
    const rec = new SR();
    rec.lang = 'en-US';
    rec.interimResults = false;
    rec.onstart = () => setRecordingWord(word);
    rec.onresult = (e) => {
      const heard = (e.results[0][0].transcript || '').toLowerCase().replace(/[^a-z]/g, '');
      const target = word.toLowerCase().replace(/[^a-z]/g, '');
      if (heard === target || heard.includes(target)) {
        setSpeakTask1((prev) => ({ ...prev, [word]: true }));
      }
    };
    rec.onerror = () => setRecordingWord(null);
    rec.onend = () => setRecordingWord(null);
    rec.start();
  };

  // 重組題操作
  const toggleUnscrambleToken = (qid, token, idx) => {
    if (submitted) return;
    setUnscrambleAns((prev) => {
      const current = prev[qid] || [];
      const tokenKey = `${idx}-${token}`;
      if (current.some((x) => x.key === tokenKey)) {
        return { ...prev, [qid]: current.filter((x) => x.key !== tokenKey) };
      }
      return { ...prev, [qid]: [...current, { key: tokenKey, text: token }] };
    });
  };

  const popUnscrambleToken = (qid) => {
    if (submitted) return;
    setUnscrambleAns((prev) => ({
      ...prev,
      [qid]: (prev[qid] || []).slice(0, -1)
    }));
  };

  // 計分
  const calcScores = () => {
    // 筆試 50 分
    let written = 0;
    WRITTEN_SPELL.forEach((q) => {
      if ((spellAns[q.id] || '').trim().toLowerCase() === q.answer) written += 2;
    });
    WRITTEN_CHOICE.forEach((q) => {
      if (choiceAns[q.id] === q.answer) written += 3;
    });
    WRITTEN_MIX.forEach((q) => {
      if ((mixAns[q.id] || '').trim().toLowerCase() === q.answer) written += 3;
    });
    WRITTEN_UNSCRAMBLE.forEach((q) => {
      const built = (unscrambleAns[q.id] || []).map((x) => x.text).join(' ').trim();
      if (built === q.answer) written += 3.5;
    });

    // 聽力 30 分
    let listening = 0;
    LISTEN_CIRCLE.forEach((q) => {
      if (listenCircleAns[q.id] === q.answer) listening += 2;
    });
    LISTEN_DIST.forEach((q) => {
      const a = listenDistAns[q.id] || {};
      if (a.dist === q.distAns && a.toy === q.toyAns) listening += 3;
    });
    LISTEN_COMBO.forEach((q) => {
      const a = listenComboAns[q.id] || {};
      if (a.color === q.colorAns && a.toy === q.toyAns) listening += 3;
    });

    // 口試 20 分
    const s1 = Object.values(speakTask1).filter(Boolean).length;
    const s2 = (speakTask2.q1 || 0) + (speakTask2.q2 || 0);
    const s3 = (speakTask3.q1 || 0) + (speakTask3.q2 || 0);
    const speaking = s1 + s2 + s3;

    // 加分項目（筆試 +15 / 聽力 +15）
    let bonusWritten = 0;
    let bonusListening = 0;
    PHONICS_BONUS_WORDS.forEach((q) => {
      if (bonusWrittenAns[q.id] === q.word) bonusWritten += 1;
      if (bonusListenAns[q.id] === q.word) bonusListening += 1;
    });
    const bonusTotal = bonusWritten + bonusListening;

    return {
      written,
      listening,
      speaking,
      total: written + listening + speaking,
      bonusWritten,
      bonusListening,
      bonusTotal
    };
  };

  const scores = calcScores();

  const handleResetAll = () => {
    setSubmitted(false);
    setTimers({ ...SECTION_TIMES });
    setTimerRunning(false);
    setSpellAns({});
    setChoiceAns({});
    setMixAns({});
    setUnscrambleAns({ u1: [], u2: [], u3: [], u4: [] });
    setBonusWrittenAns({});
    setListenCircleAns({});
    setListenDistAns({});
    setListenComboAns({});
    setBonusListenAns({});
    setSpeakTask1({});
    setSpeakTask2({ q1: 0, q2: 0 });
    setSpeakTask3({ q1: 0, q2: 0 });
    setSection('written');
  };

  const handleDownloadPDF = () => {
    const prevTitle = document.title;
    const safeName = (studentName || 'Student').trim().replace(/\s+/g, '_');
    document.title = `Toy_Color_Exam_${safeName}_${scores.total}pts`;
    window.print();
    setTimeout(() => {
      document.title = prevTitle;
    }, 500);
  };

  const handleDownloadHTML = () => {
    const esc = (str) =>
      String(str ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
    const badge = (ok) =>
      ok
        ? '<span style="color:#059669;font-weight:900;">✓ 正確</span>'
        : '<span style="color:#e11d48;font-weight:900;">✗ 錯誤</span>';

    const spellRows = WRITTEN_SPELL.map((q, i) => {
      const val = (spellAns[q.id] || '').trim();
      const ok = val.toLowerCase() === q.answer;
      return `<tr><td>${i + 1}. ${q.emoji} ${q.zh}</td><td><b>${esc(val || '(未作答)')}</b></td><td>${q.answer}</td><td>${badge(ok)}</td></tr>`;
    }).join('');

    const choiceRows = WRITTEN_CHOICE.map((q, i) => {
      const val = choiceAns[q.id] || '';
      const ok = val === q.answer;
      return `<tr><td>${i + 1}. ${esc(q.prompt)}</td><td><b>${esc(val || '(未作答)')}</b></td><td>${q.answer}</td><td>${badge(ok)}</td></tr>`;
    }).join('');

    const mixRows = WRITTEN_MIX.map((q, i) => {
      const val = (mixAns[q.id] || '').trim();
      const ok = val.toLowerCase() === q.answer;
      const expr = `${q.blank === 'left' ? '___' : q.left} + ${q.blank === 'right' ? '___' : q.right} = ${q.blank === 'result' ? '___' : q.result}`;
      return `<tr><td>${i + 1}. ${expr}</td><td><b>${esc(val || '(未作答)')}</b></td><td>${q.answer}</td><td>${badge(ok)}</td></tr>`;
    }).join('');

    const unscrambleRows = WRITTEN_UNSCRAMBLE.map((q, i) => {
      const built = (unscrambleAns[q.id] || []).map((x) => x.text).join(' ').trim();
      const ok = built === q.answer;
      return `<tr><td>${i + 1}. 重組</td><td><b>${esc(built || '(未作答)')}</b></td><td>${esc(q.answer)}</td><td>${badge(ok)}</td></tr>`;
    }).join('');

    const bonusWrittenCards = PHONICS_BONUS_WORDS.map((q, i) => {
      const val = bonusWrittenAns[q.id] || '';
      const ok = val === q.word;
      return `<div class="card ${ok ? 'ok' : 'err'}"><div><b>${i + 1}. ${q.emoji} ${q.zh}</b></div><div>作答：${esc(val || '(未選)')}</div><div>答案：${q.word} ${ok ? '✓' : '✗'}</div></div>`;
    }).join('');

    const listenCircleRows = LISTEN_CIRCLE.map((q, i) => {
      const val = listenCircleAns[q.id] || '';
      const ok = val === q.answer;
      return `<tr><td>${i + 1}. (${q.options.join(' / ')})</td><td><b>${esc(val || '(未作答)')}</b></td><td>${q.answer}</td><td>${badge(ok)}</td></tr>`;
    }).join('');

    const listenDistRows = LISTEN_DIST.map((q, i) => {
      const a = listenDistAns[q.id] || {};
      const ok = a.dist === q.distAns && a.toy === q.toyAns;
      return `<tr><td>${i + 1}. ${esc(q.script)}</td><td><b>${esc(a.dist || '-')} / ${esc(a.toy || '-')}</b></td><td>${q.distAns} / ${q.toyAns}</td><td>${badge(ok)}</td></tr>`;
    }).join('');

    const listenComboRows = LISTEN_COMBO.map((q, i) => {
      const a = listenComboAns[q.id] || {};
      const ok = a.color === q.colorAns && a.toy === q.toyAns;
      return `<tr><td>${i + 1}. ${esc(q.script)}</td><td><b>${esc(a.color || '-')} ${esc(a.toy || '-')}</b></td><td>${q.colorAns} ${q.toyAns}</td><td>${badge(ok)}</td></tr>`;
    }).join('');

    const bonusListenCards = PHONICS_BONUS_WORDS.map((q, i) => {
      const val = bonusListenAns[q.id] || '';
      const ok = val === q.word;
      return `<div class="card ${ok ? 'ok' : 'err'}"><div><b>${i + 1}. (${q.options.join('/')})</b></div><div>作答：${esc(val || '(未選)')}</div><div>答案：${q.word} ${ok ? '✓' : '✗'}</div></div>`;
    }).join('');

    const speak1Items = TOY_LIST.map((w) => `<span class="pill ${speakTask1[w] ? 'ok' : 'err'}">${w}: ${speakTask1[w] ? '1分 ✓' : '0分'}</span>`).join('');

    const safeName = (studentName || 'Student').trim().replace(/\s+/g, '_');
    const html = `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Toy & Color 測驗結果 - ${esc(studentName || '未填寫')}</title>
<style>
  body { font-family: "Noto Sans TC", "Microsoft JhengHei", sans-serif; background: #f8fafc; color: #1e293b; margin: 0; padding: 24px; line-height: 1.5; }
  .wrap { max-width: 960px; margin: 0 auto; background: #fff; padding: 28px; border-radius: 20px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); }
  h1 { margin: 0 0 6px; font-size: 24px; }
  h2 { margin: 24px 0 10px; font-size: 18px; padding-bottom: 6px; border-bottom: 2px solid #e2e8f0; }
  h3 { margin: 16px 0 8px; font-size: 15px; color: #334155; }
  .summary { display: flex; flex-wrap: wrap; gap: 10px; margin: 14px 0 20px; padding: 14px; background: #f1f5f9; border-radius: 14px; font-weight: 900; }
  .pill { display: inline-block; padding: 4px 10px; border-radius: 10px; background: #fff; border: 1px solid #cbd5e1; margin: 2px; font-size: 13px; }
  .pill.ok { background: #d1fae5; border-color: #10b981; color: #065f46; }
  .pill.err { background: #ffe4e6; border-color: #f43f5e; color: #9f1239; }
  table { width: 100%; border-collapse: collapse; margin-bottom: 12px; font-size: 13px; }
  th, td { border: 1px solid #e2e8f0; padding: 8px 10px; text-align: left; }
  th { background: #f8fafc; }
  .grid3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
  .card { border: 2px solid #e2e8f0; border-radius: 12px; padding: 8px 10px; font-size: 13px; }
  .card.ok { background: #ecfdf5; border-color: #34d399; }
  .card.err { background: #fff1f2; border-color: #fb7185; }
  @media print { body { background: #fff; padding: 0; } .wrap { box-shadow: none; padding: 12px; } }
</style>
</head>
<body>
<div class="wrap">
  <h1>📝 Toy &amp; Color 綜合測驗結果（離線版）</h1>
  <div style="font-size:15px;font-weight:900;color:#0f172a;margin-top:6px;">學生姓名：${esc(studentName || '未填寫')}</div>
  <div class="summary">
    <span class="pill">筆試：${scores.written}/50</span>
    <span class="pill">聽力：${scores.listening}/30</span>
    <span class="pill">口試：${scores.speaking}/20</span>
    <span class="pill">正卷總分：${scores.total}/100</span>
    <span class="pill">加分（筆試+${scores.bonusWritten}／聽力+${scores.bonusListening}）：+${scores.bonusTotal}/30</span>
  </div>

  <h2>第一部分：筆試（${scores.written}/50 + 加分 ${scores.bonusWritten}/15）</h2>
  <h3>A. 單字拼寫填空 Look and Spell</h3>
  <table><tr><th>題目</th><th>學生作答</th><th>參考答案</th><th>結果</th></tr>${spellRows}</table>
  <h3>B. 遠近判斷選擇 Read and Choose</h3>
  <table><tr><th>題目</th><th>學生作答</th><th>參考答案</th><th>結果</th></tr>${choiceRows}</table>
  <h3>C. 色彩實驗室混色題 Color Mixing Lab</h3>
  <table><tr><th>題目</th><th>學生作答</th><th>參考答案</th><th>結果</th></tr>${mixRows}</table>
  <h3>D. 句子重組 Unscramble</h3>
  <table><tr><th>題目</th><th>學生作答</th><th>參考答案</th><th>結果</th></tr>${unscrambleRows}</table>
  <h3>⭐ E. 【加分題】Phonics 單字識別（3×5）</h3>
  <div class="grid3">${bonusWrittenCards}</div>

  <h2>第二部分：聽力（${scores.listening}/30 + 加分 ${scores.bonusListening}/15）</h2>
  <h3>A. 聽音辨字 Listen and Circle</h3>
  <table><tr><th>選項</th><th>學生作答</th><th>參考答案</th><th>結果</th></tr>${listenCircleRows}</table>
  <h3>B. 聽對話判斷距離 Listen and Check</h3>
  <table><tr><th>題目</th><th>學生作答</th><th>參考答案</th><th>結果</th></tr>${listenDistRows}</table>
  <h3>C. 聽力綜合配對 Listen and Match</h3>
  <table><tr><th>題目</th><th>學生作答</th><th>參考答案</th><th>結果</th></tr>${listenComboRows}</table>
  <h3>⭐ D. 【加分題】聽力識別（3×5）</h3>
  <div class="grid3">${bonusListenCards}</div>

  <h2>第三部分：口試（${scores.speaking}/20）</h2>
  <h3>Task 1：單字發音快問快答（6 分）</h3>
  <div>${speak1Items}</div>
  <h3>Task 2：遠近指示對話 Near or Far Q&amp;A（8 分）</h3>
  <table>
    <tr><th>題目</th><th>得分</th></tr>
    <tr><td>👇 近處 Near — What's this? (It's a doll.)</td><td><b>${speakTask2.q1 || 0} / 4 分</b></td></tr>
    <tr><td>👉 遠處 Far — What's that? (It's a kite.)</td><td><b>${speakTask2.q2 || 0} / 4 分</b></td></tr>
  </table>
  <h3>Task 3：玩具店顏色問答 Toy Shop Q&amp;A（6 分）</h3>
  <table>
    <tr><th>題目</th><th>得分</th></tr>
    <tr><td>What color is it? (It's red.)</td><td><b>${speakTask3.q1 || 0} / 3 分</b></td></tr>
    <tr><td>What is it? (It's a green robot.)</td><td><b>${speakTask3.q2 || 0} / 3 分</b></td></tr>
  </table>
</div>
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Toy_Color_Exam_${safeName}_${scores.total}pts.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-amber-50 to-pink-50 p-3 sm:p-5 font-sans text-slate-800">
      <div className="max-w-5xl mx-auto flex flex-col gap-4">
        {/* 頂部考卷標頭 */}
        <header className="bg-white/95 rounded-3xl p-4 shadow-md border-2 border-white flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900">
              📝 Toy &amp; Color 綜合測驗卷
            </h1>
            <p className="text-xs font-bold text-slate-500">
              總分 100 分（筆試 50 ／ 聽力 30 ／ 口試 20）＋ 加分題最高 30 分
            </p>
            <p className="hidden print:block text-sm font-black text-slate-800 mt-1">
              學生姓名：{studentName || '未填寫'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 print:hidden">
            <input
              type="text"
              placeholder="輸入學生姓名"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              className="px-3 py-1.5 rounded-xl border-2 border-slate-200 text-sm font-bold focus:outline-none focus:border-sky-400 w-36"
            />
            <div className="flex items-center gap-1.5 bg-amber-100 border border-amber-300 px-3 py-1.5 rounded-xl font-black text-amber-900 text-sm">
              <Clock size={16} />
              <span>{formatTime(timers[section])}</span>
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                className="ml-1 p-1 rounded-lg bg-amber-200 hover:bg-amber-300"
                title={timerRunning ? '暫停' : '開始計時'}
              >
                {timerRunning ? <Pause size={14} /> : <Play size={14} />}
              </button>
            </div>
          </div>
        </header>

        {/* 三大部分切換頁籤 */}
        <nav className="grid grid-cols-3 gap-2.5 print:hidden">
          {[
            { id: 'written', icon: PenTool, label: '第一部分：筆試', sub: '40 分鐘・50 分', color: 'bg-sky-500 border-sky-600' },
            { id: 'listening', icon: Headphones, label: '第二部分：聽力', sub: '20 分鐘・30 分', color: 'bg-purple-500 border-purple-600' },
            { id: 'speaking', icon: Mic, label: '第三部分：口試', sub: '10 分鐘・20 分', color: 'bg-rose-500 border-rose-600' }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = section === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSection(tab.id)}
                className={`p-3 rounded-2xl border-2 text-left transition flex items-center gap-2.5 ${
                  active
                    ? `${tab.color} text-white shadow-md`
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <Icon size={20} className="shrink-0" />
                <div className="min-w-0">
                  <div className="font-black text-xs sm:text-sm truncate">{tab.label}</div>
                  <div className={`text-[11px] font-bold ${active ? 'text-white/90' : 'text-slate-400'}`}>
                    {tab.sub}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>

        {/* ========================================== */}
        {/* 第一部分：筆試 (50 分 + Phonics 加分 15 分) */}
        {/* ========================================== */}
        <div className={`${section === 'written' ? 'flex' : 'hidden print:flex'} bg-white rounded-3xl p-4 sm:p-6 shadow-md border-2 border-sky-100 flex-col gap-6`}>
          <h2 className="hidden print:block text-xl font-black text-sky-800 border-b-2 border-sky-200 pb-1">
            第一部分：筆試 (50 分 + 加分 {scores.bonusWritten}/15)
          </h2>
          {/* A. 拼寫填空 */}
          <section>
            <h2 className="text-lg font-black text-sky-700 mb-3">A. 單字拼寫填空 Look and Spell（每題 2 分，共 12 分）</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {WRITTEN_SPELL.map((q, idx) => {
                const val = (spellAns[q.id] || '').trim().toLowerCase();
                const ok = val === q.answer;
                return (
                  <div key={q.id} className="p-3 rounded-2xl bg-slate-50 border-2 border-slate-200 flex items-center justify-between gap-2">
                    <span className="font-black text-sm text-slate-700">
                      {idx + 1}. {q.emoji} {q.zh}
                    </span>
                    <div className="flex items-center gap-1">
                      <input
                        type="text"
                        disabled={submitted}
                        value={spellAns[q.id] || ''}
                        onChange={(e) => setSpellAns((p) => ({ ...p, [q.id]: e.target.value }))}
                        placeholder={q.answer.includes('-') ? 'xx-xx' : '_'.repeat(q.answer.length)}
                        className="w-24 px-2 py-1 rounded-lg border-2 border-slate-300 text-center font-black text-sm focus:border-sky-500 outline-none"
                      />
                      {submitted && (ok ? <CheckCircle2 size={18} className="text-emerald-500" /> : <XCircle size={18} className="text-rose-500" />)}
                    </div>
                  </div>
                );
              })}
            </div>
            {submitted && (
              <p className="text-xs font-bold text-slate-500 mt-2">
                參考答案：1. robot / 2. yo-yo / 3. kite / 4. purple / 5. orange / 6. yellow
              </p>
            )}
          </section>

          {/* B. 遠近判斷選擇 */}
          <section>
            <h2 className="text-lg font-black text-sky-700 mb-3">B. 遠近判斷選擇 Read and Choose（每題 3 分，共 12 分）</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {WRITTEN_CHOICE.map((q, idx) => (
                <div key={q.id} className="p-3.5 rounded-2xl bg-slate-50 border-2 border-slate-200 flex flex-col gap-2">
                  <div className="font-black text-sm text-slate-800">{idx + 1}. {q.prompt}</div>
                  <div className="flex flex-col gap-1.5">
                    {q.options.map((opt) => {
                      const picked = choiceAns[q.id] === opt.key;
                      const isAns = opt.key === q.answer;
                      let style = 'bg-white border-slate-200 hover:border-sky-300';
                      if (picked && !submitted) style = 'bg-sky-500 text-white border-sky-600';
                      if (submitted && isAns) style = 'bg-emerald-100 border-emerald-500 text-emerald-900';
                      if (submitted && picked && !isAns) style = 'bg-rose-100 border-rose-500 text-rose-900';
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          disabled={submitted}
                          onClick={() => setChoiceAns((p) => ({ ...p, [q.id]: opt.key }))}
                          className={`px-3 py-1.5 rounded-xl border-2 text-left text-sm font-bold transition ${style}`}
                        >
                          ({opt.key}) {opt.text}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* C. 混色題 */}
          <section>
            <h2 className="text-lg font-black text-sky-700 mb-3">C. 色彩實驗室混色題 Color Mixing Lab（每題 3 分，共 12 分）</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {WRITTEN_MIX.map((q, idx) => {
                const ok = (mixAns[q.id] || '').trim().toLowerCase() === q.answer;
                const renderSlot = (field, val) => {
                  if (q.blank === field) {
                    return (
                      <input
                        type="text"
                        disabled={submitted}
                        value={mixAns[q.id] || ''}
                        onChange={(e) => setMixAns((p) => ({ ...p, [q.id]: e.target.value }))}
                        placeholder="?"
                        className="w-24 px-2 py-1 rounded-lg border-2 border-amber-400 bg-white text-center font-black text-sm focus:outline-none"
                      />
                    );
                  }
                  return (
                    <span
                      className="px-3 py-1 rounded-lg font-black text-sm text-white shadow-sm"
                      style={{ backgroundColor: COLOR_HEX[val], color: val === 'yellow' ? '#422006' : '#FFF' }}
                    >
                      {val}
                    </span>
                  );
                };
                return (
                  <div key={q.id} className="p-3 rounded-2xl bg-amber-50 border-2 border-amber-200 flex items-center justify-center gap-2 font-black">
                    <span className="text-slate-500 text-sm mr-1">{idx + 1}.</span>
                    {renderSlot('left', q.left)}
                    <span>+</span>
                    {renderSlot('right', q.right)}
                    <span>=</span>
                    {renderSlot('result', q.result)}
                    {submitted && (ok ? <CheckCircle2 size={18} className="text-emerald-500" /> : <XCircle size={18} className="text-rose-500" />)}
                  </div>
                );
              })}
            </div>
          </section>

          {/* D. 句子重組 */}
          <section>
            <h2 className="text-lg font-black text-sky-700 mb-3">D. 句子重組 Unscramble（每題 3.5 分，共 14 分）</h2>
            <div className="flex flex-col gap-3">
              {WRITTEN_UNSCRAMBLE.map((q, idx) => {
                const chosen = unscrambleAns[q.id] || [];
                const built = chosen.map((x) => x.text).join(' ').trim();
                const ok = built === q.answer;
                return (
                  <div key={q.id} className="p-3.5 rounded-2xl bg-slate-50 border-2 border-slate-200 flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="font-black text-sm text-slate-700">第 {idx + 1} 題：點擊單字拼成句子</span>
                      <button
                        type="button"
                        disabled={submitted || chosen.length === 0}
                        onClick={() => popUnscrambleToken(q.id)}
                        className="text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-200 hover:bg-slate-300 flex items-center gap-1 disabled:opacity-40 print:hidden"
                      >
                        <Delete size={14} /> 退回
                      </button>
                    </div>
                    <div className="min-h-[42px] px-3 py-2 rounded-xl bg-white border-2 border-dashed border-sky-300 flex flex-wrap items-center gap-1.5 font-black text-sky-900">
                      {chosen.length === 0 ? (
                        <span className="text-slate-300 text-sm">請依序點擊下方單字卡...</span>
                      ) : (
                        chosen.map((item) => (
                          <span key={item.key} className="px-2.5 py-0.5 rounded-lg bg-sky-100 border border-sky-300 text-sm">
                            {item.text}
                          </span>
                        ))
                      )}
                      {submitted && (
                        <span className="ml-auto">
                          {ok ? <CheckCircle2 size={18} className="text-emerald-500" /> : <XCircle size={18} className="text-rose-500" />}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {q.pool.map((tok, tIdx) => {
                        const key = `${tIdx}-${tok}`;
                        const used = chosen.some((x) => x.key === key);
                        return (
                          <button
                            key={key}
                            type="button"
                            disabled={submitted}
                            onClick={() => toggleUnscrambleToken(q.id, tok, tIdx)}
                            className={`px-3 py-1 rounded-xl border-2 font-black text-sm transition ${
                              used ? 'bg-slate-200 text-slate-400 border-slate-200' : 'bg-amber-300 hover:bg-amber-400 border-amber-500 text-amber-950'
                            }`}
                          >
                            {tok}
                          </button>
                        );
                      })}
                    </div>
                    {submitted && !ok && <p className="text-xs font-bold text-emerald-700">正確答案：{q.answer}</p>}
                  </div>
                );
              })}
            </div>
          </section>

          {/* E. 筆試加分：Phonics 單字識別 (3×5) */}
          <section className="pt-4 border-t-2 border-dashed border-amber-300">
            <h2 className="text-lg font-black text-amber-700 mb-3">
              ⭐ E. 【加分題】Phonics 單字識別（每題 +1 分，共 +15 分）
            </h2>
            <div className="grid grid-cols-3 gap-3">
              {PHONICS_BONUS_WORDS.map((q, idx) => (
                <div key={q.id} className="p-3 rounded-2xl bg-amber-50/70 border-2 border-amber-200 flex flex-col gap-2">
                  <span className="font-black text-sm text-amber-950">
                    {idx + 1}. {q.emoji} {q.zh}
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {q.options.map((opt) => {
                      const picked = bonusWrittenAns[q.id] === opt;
                      const isAns = opt === q.word;
                      let style = 'bg-white border-slate-200 hover:border-amber-400';
                      if (picked && !submitted) style = 'bg-amber-500 text-white border-amber-600';
                      if (submitted && isAns && picked) style = 'bg-emerald-500 text-white border-emerald-600';
                      if (submitted && isAns && !picked) style = 'bg-emerald-100 border-emerald-500 text-emerald-900';
                      if (submitted && picked && !isAns) style = 'bg-rose-100 border-rose-500 text-rose-900';
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={submitted}
                          onClick={() => setBonusWrittenAns((p) => ({ ...p, [q.id]: opt }))}
                          className={`py-1 rounded-xl border-2 font-black text-xs transition ${style}`}
                        >
                          {submitted && picked && isAns ? `✓ ${opt}` : opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="flex justify-end print:hidden">
            <button
              type="button"
              onClick={() => setSection('listening')}
              className="px-6 py-2.5 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-black text-sm flex items-center gap-1.5 shadow"
            >
              前往第二部分：聽力 <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* ========================================== */}
        {/* 第二部分：聽力 (30 分 + 加分 15 分) */}
        {/* ========================================== */}
        <div className={`${section === 'listening' ? 'flex' : 'hidden print:flex'} bg-white rounded-3xl p-4 sm:p-6 shadow-md border-2 border-purple-100 flex-col gap-6`}>
          <h2 className="hidden print:block text-xl font-black text-purple-800 border-b-2 border-purple-200 pb-1">
            第二部分：聽力 (30 分 + 加分 {scores.bonusListening}/15)
          </h2>
          {/* A. 聽音辨字 */}
          <section>
            <h2 className="text-lg font-black text-purple-700 mb-3">A. 聽音辨字 Listen and Circle（每題 2 分，共 12 分）</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {LISTEN_CIRCLE.map((q, idx) => (
                <div key={q.id} className="p-3 rounded-2xl bg-purple-50/70 border-2 border-purple-200 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="font-black text-sm text-purple-900">第 {idx + 1} 題</span>
                    <button
                      type="button"
                      onClick={() => playAudio(q.audioKey)}
                      className="px-3 py-1 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs flex items-center gap-1 print:hidden"
                    >
                      <Volume2 size={14} /> 播放
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {q.options.map((opt) => {
                      const picked = listenCircleAns[q.id] === opt;
                      const isAns = opt === q.answer;
                      let style = 'bg-white border-slate-200 hover:border-purple-400';
                      if (picked && !submitted) style = 'bg-purple-600 text-white border-purple-700';
                      if (submitted && isAns && picked) style = 'bg-emerald-500 text-white border-emerald-600';
                      if (submitted && isAns && !picked) style = 'bg-emerald-100 border-emerald-500 text-emerald-900';
                      if (submitted && picked && !isAns) style = 'bg-rose-100 border-rose-500 text-rose-900';
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={submitted}
                          onClick={() => setListenCircleAns((p) => ({ ...p, [q.id]: opt }))}
                          className={`py-1.5 rounded-xl border-2 font-black text-xs transition ${style}`}
                        >
                          {submitted && picked && isAns ? `✓ ${opt}` : opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* B. 聽對話判斷距離與玩具 */}
          <section>
            <h2 className="text-lg font-black text-purple-700 mb-3">B. 聽對話判斷距離 Listen and Check（每題 3 分，共 9 分）</h2>
            <div className="flex flex-col gap-3">
              {LISTEN_DIST.map((q, idx) => {
                const ans = listenDistAns[q.id] || {};
                const ok = ans.dist === q.distAns && ans.toy === q.toyAns;
                return (
                  <div key={q.id} className="p-3.5 rounded-2xl bg-slate-50 border-2 border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="font-black text-sm">第 {idx + 1} 題</span>
                      <button
                        type="button"
                        onClick={() => playAudio(q.script)}
                        className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1 print:hidden"
                      >
                        <Volume2 size={14} /> 播放對話
                      </button>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {[
                        { v: 'near', label: '👇 近處 (this)' },
                        { v: 'far', label: '👉 遠處 (that)' }
                      ].map((d) => (
                        <button
                          key={d.v}
                          type="button"
                          disabled={submitted}
                          onClick={() => setListenDistAns((p) => ({ ...p, [q.id]: { ...ans, dist: d.v } }))}
                          className={`px-3 py-1 rounded-xl border-2 text-xs font-black ${
                            ans.dist === d.v ? 'bg-emerald-500 text-white border-emerald-600' : 'bg-white border-slate-300'
                          }`}
                        >
                          {d.label}
                        </button>
                      ))}
                      <select
                        disabled={submitted}
                        value={ans.toy || ''}
                        onChange={(e) => setListenDistAns((p) => ({ ...p, [q.id]: { ...ans, toy: e.target.value } }))}
                        className="px-3 py-1 rounded-xl border-2 border-slate-300 font-black text-xs bg-white"
                      >
                        <option value="">選擇玩具...</option>
                        {TOY_LIST.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                      {submitted && (ok ? <CheckCircle2 size={18} className="text-emerald-500" /> : <XCircle size={18} className="text-rose-500" />)}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* C. 聽力綜合配對 */}
          <section>
            <h2 className="text-lg font-black text-purple-700 mb-3">C. 聽力綜合配對 Listen and Match（每題 3 分，共 9 分）</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {LISTEN_COMBO.map((q, idx) => {
                const ans = listenComboAns[q.id] || {};
                const ok = ans.color === q.colorAns && ans.toy === q.toyAns;
                return (
                  <div key={q.id} className="p-3.5 rounded-2xl bg-slate-50 border-2 border-slate-200 flex flex-col items-center gap-2.5">
                    <div className="w-full flex items-center justify-between">
                      <span className="font-black text-sm">第 {idx + 1} 題</span>
                      <button
                        type="button"
                        onClick={() => playAudio(q.script)}
                        className="px-3 py-1 rounded-xl bg-pink-500 hover:bg-pink-600 text-white font-bold text-xs flex items-center gap-1 print:hidden"
                      >
                        <Volume2 size={14} /> 播放
                      </button>
                    </div>
                    <div className="w-20 h-20 rounded-2xl bg-white border-2 border-slate-200 flex items-center justify-center">
                      {ans.toy ? (
                        <ToySVG toyId={ans.toy} hexColor={COLOR_HEX[ans.color] || '#94A3B8'} className="w-16 h-16" />
                      ) : (
                        <span className="text-slate-300 text-xs font-bold">預覽</span>
                      )}
                    </div>
                    <div className="flex gap-1.5 w-full">
                      <select
                        disabled={submitted}
                        value={ans.color || ''}
                        onChange={(e) => setListenComboAns((p) => ({ ...p, [q.id]: { ...ans, color: e.target.value } }))}
                        className="flex-1 px-2 py-1 rounded-xl border-2 border-slate-300 font-black text-xs bg-white"
                      >
                        <option value="">顏色</option>
                        {Object.keys(COLOR_HEX).map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                      <select
                        disabled={submitted}
                        value={ans.toy || ''}
                        onChange={(e) => setListenComboAns((p) => ({ ...p, [q.id]: { ...ans, toy: e.target.value } }))}
                        className="flex-1 px-2 py-1 rounded-xl border-2 border-slate-300 font-black text-xs bg-white"
                      >
                        <option value="">玩具</option>
                        {TOY_LIST.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                    {submitted && (
                      <div className="text-xs font-bold">
                        {ok ? <span className="text-emerald-600">✅ 答對！</span> : <span className="text-rose-600">答案：{q.colorAns} {q.toyAns}</span>}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* D. 聽力識別加分 (3×5) */}
          <section className="pt-4 border-t-2 border-dashed border-amber-300">
            <h2 className="text-lg font-black text-amber-700 mb-3">
              ⭐ D. 【加分題】聽力識別（每題 +1 分，共 +15 分）
            </h2>
            <div className="grid grid-cols-3 gap-3">
              {PHONICS_BONUS_WORDS.map((q, idx) => (
                <div key={q.id} className="p-3 rounded-2xl bg-amber-50/70 border-2 border-amber-200 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="font-black text-sm text-amber-950">第 {idx + 1} 題</span>
                    <button
                      type="button"
                      onClick={() => playAudio(q.word)}
                      className="px-3 py-1 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs flex items-center gap-1 print:hidden"
                    >
                      <Volume2 size={14} /> 播放
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {q.options.map((opt) => {
                      const picked = bonusListenAns[q.id] === opt;
                      const isAns = opt === q.word;
                      let style = 'bg-white border-slate-200 hover:border-amber-400';
                      if (picked && !submitted) style = 'bg-amber-500 text-white border-amber-600';
                      if (submitted && isAns && picked) style = 'bg-emerald-500 text-white border-emerald-600';
                      if (submitted && isAns && !picked) style = 'bg-emerald-100 border-emerald-500 text-emerald-900';
                      if (submitted && picked && !isAns) style = 'bg-rose-100 border-rose-500 text-rose-900';
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={submitted}
                          onClick={() => setBonusListenAns((p) => ({ ...p, [q.id]: opt }))}
                          className={`py-1 rounded-xl border-2 font-black text-xs transition ${style}`}
                        >
                          {submitted && picked && isAns ? `✓ ${opt}` : opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="flex justify-end print:hidden">
            <button
              type="button"
              onClick={() => setSection('speaking')}
              className="px-6 py-2.5 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white font-black text-sm flex items-center gap-1.5 shadow"
            >
              前往第三部分：口試 <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* ========================================== */}
        {/* 第三部分：口試 (20 分) */}
        {/* ========================================== */}
        <div className={`${section === 'speaking' ? 'flex' : 'hidden print:flex'} bg-white rounded-3xl p-4 sm:p-6 shadow-md border-2 border-rose-100 flex-col gap-6`}>
          <h2 className="hidden print:block text-xl font-black text-rose-800 border-b-2 border-rose-200 pb-1">
            第三部分：口試 (20 分)
          </h2>
          {/* Task 1 */}
          <section>
            <h2 className="text-lg font-black text-rose-600 mb-2">Task 1：單字發音快問快答（每字 1 分，共 6 分）</h2>
            <p className="text-xs font-bold text-slate-500 mb-3">學生大聲念出單字，可點麥克風自動檢測，或由老師直接點擊卡片打勾給分。</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
              {TOY_LIST.map((word) => {
                const passed = !!speakTask1[word];
                return (
                  <div
                    key={word}
                    className={`p-2.5 rounded-2xl border-2 flex flex-col items-center gap-1.5 ${
                      passed ? 'bg-emerald-50 border-emerald-400' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <ToySVG toyId={word} hexColor="#38BDF8" className="w-14 h-14" />
                    <span className="font-black text-sm">{word}</span>
                    <span className="hidden print:inline text-xs font-black text-slate-600">
                      {passed ? '✓ 1 分' : '0 分'}
                    </span>
                    <div className="flex gap-1 print:hidden">
                      <button
                        type="button"
                        onClick={() => checkPronunciation(word)}
                        className={`p-1.5 rounded-lg text-white ${recordingWord === word ? 'bg-amber-500 animate-pulse' : 'bg-rose-500 hover:bg-rose-600'}`}
                        title="麥克風辨識"
                      >
                        <Mic size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setSpeakTask1((p) => ({ ...p, [word]: !p[word] }))}
                        className={`px-2 py-1 rounded-lg text-xs font-black ${passed ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-700'}`}
                      >
                        {passed ? '✓' : '給分'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Task 2 */}
          <section>
            <h2 className="text-lg font-black text-rose-600 mb-3">Task 2：遠近指示對話 Near or Far Q&amp;A（每題 4 分，共 8 分）</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                { key: 'q1', dist: '👇 近處 Near', q: "What's this?", a: "It's a doll.", toy: 'doll', hex: '#F472B6' },
                { key: 'q2', dist: '👉 遠處 Far', q: "What's that?", a: "It's a kite.", toy: 'kite', hex: '#FACC15' }
              ].map((item) => (
                <div key={item.key} className="p-3.5 rounded-2xl bg-rose-50/60 border-2 border-rose-200 flex items-center gap-3">
                  <ToySVG toyId={item.toy} hexColor={item.hex} className="w-16 h-16 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-black text-rose-700">{item.dist}</div>
                    <div className="font-black text-sm">師：{item.q}</div>
                    <div className="text-xs font-bold text-slate-500 mb-2">參考答：{item.a}</div>
                    <div className="flex gap-1">
                      {[0, 2, 4].map((pts) => (
                        <button
                          key={pts}
                          type="button"
                          onClick={() => setSpeakTask2((p) => ({ ...p, [item.key]: pts }))}
                          className={`px-2.5 py-1 rounded-lg text-xs font-black border ${
                            speakTask2[item.key] === pts ? 'bg-rose-500 text-white border-rose-600' : 'bg-white border-slate-300'
                          }`}
                        >
                          {pts} 分
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Task 3 */}
          <section>
            <h2 className="text-lg font-black text-rose-600 mb-3">Task 3：玩具店顏色問答 Toy Shop Q&amp;A（每題 3 分，共 6 分）</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                { key: 'q1', q: 'What color is it?', a: "It's red.", toy: 'car', hex: '#EF4444' },
                { key: 'q2', q: 'What is it?', a: "It's a green robot.", toy: 'robot', hex: '#22C55E' }
              ].map((item) => (
                <div key={item.key} className="p-3.5 rounded-2xl bg-sky-50/70 border-2 border-sky-200 flex items-center gap-3">
                  <ToySVG toyId={item.toy} hexColor={item.hex} className="w-16 h-16 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="font-black text-sm">師：{item.q}</div>
                    <div className="text-xs font-bold text-slate-500 mb-2">參考答：{item.a}</div>
                    <div className="flex gap-1">
                      {[0, 1, 2, 3].map((pts) => (
                        <button
                          key={pts}
                          type="button"
                          onClick={() => setSpeakTask3((p) => ({ ...p, [item.key]: pts }))}
                          className={`px-2.5 py-1 rounded-lg text-xs font-black border ${
                            speakTask3[item.key] === pts ? 'bg-sky-600 text-white border-sky-700' : 'bg-white border-slate-300'
                          }`}
                        >
                          {pts} 分
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* 底部操作列與交卷成績單 */}
        <footer className="bg-white/95 rounded-3xl p-4 shadow-md border-2 border-white flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 text-sm font-black">
            <span className="text-sky-700">筆試：{submitted ? `${scores.written}/50` : '--/50'}</span>
            <span className="text-purple-700">聽力：{submitted ? `${scores.listening}/30` : '--/30'}</span>
            <span className="text-rose-700">口試：{scores.speaking}/20</span>
            <span className="text-amber-600">
              加分：{submitted ? `+${scores.bonusTotal}/30` : '--/30'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 print:hidden">
            <button
              type="button"
              onClick={handleResetAll}
              className="px-4 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-sm flex items-center gap-1.5"
            >
              <RotateCcw size={16} /> 重考
            </button>
            {submitted && (
              <>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-4 py-2 rounded-2xl bg-indigo-100 hover:bg-indigo-200 text-indigo-800 font-black text-sm flex items-center gap-1.5"
                >
                  <Printer size={16} /> 列印
                </button>
                <button
                  type="button"
                  onClick={handleDownloadPDF}
                  className="px-4 py-2 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-black text-sm flex items-center gap-1.5 shadow"
                  title="在列印視窗將「目的地」選為「另存為 PDF」即可下載"
                >
                  <Download size={16} /> 下載 PDF
                </button>
                <button
                  type="button"
                  onClick={handleDownloadHTML}
                  className="px-4 py-2 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-black text-sm flex items-center gap-1.5 shadow"
                  title="保存為完整離線版網頁（.html），包含所有題目與批改結果"
                >
                  <Download size={16} /> 保存離線網頁
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => {
                setSubmitted(true);
                setTimerRunning(false);
              }}
              className="px-6 py-2 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-sm flex items-center gap-1.5 shadow"
            >
              <Award size={18} />{' '}
              {submitted ? `總分：${scores.total}/100 (+${scores.bonusTotal})` : '交卷並計算總分'}
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}