// ALGORA — Asosiy ilova mantiqi
const STORAGE_KEY = 'algora_state_v1';

const DEFAULT_STATE = {
  xp: 0,
  streak: 1,
  lastStudyDate: new Date().toISOString().slice(0, 10),
  hearts: 5,
  completedLessons: [],
  theme: 'light'
};

let state = loadState();
let currentLesson = null;
let currentQIndex = 0;
let selectedOption = null;
let builtTokens = [];
let answerChecked = false;
let earnedXpInSession = 0;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// Qaldirg'och maskot (milliy o'zbek do'ppisi bilan) - 4 ta reaksiya: 'idle', 'happy', 'sad', 'wave'
function getMascotSVG(mood = 'idle') {
  const eyes = mood === 'happy'
    ? `<path d="M52 72 Q58 64 64 72" fill="none" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
       <path d="M86 72 Q92 64 98 72" fill="none" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>`
    : mood === 'sad'
    ? `<circle cx="58" cy="72" r="7" fill="#f8fafc"/><circle cx="58" cy="74" r="3.8" fill="#0f172a"/>
       <circle cx="92" cy="72" r="7" fill="#f8fafc"/><circle cx="92" cy="74" r="3.8" fill="#0f172a"/>
       <path d="M52 63 L63 66" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>
       <path d="M98 63 L87 66" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>`
    : `<circle cx="58" cy="70" r="8" fill="#f8fafc"/><circle cx="59" cy="70" r="4.5" fill="#0f172a"/><circle cx="60.5" cy="68.5" r="1.5" fill="#fff"/>
       <circle cx="92" cy="70" r="8" fill="#f8fafc"/><circle cx="93" cy="70" r="4.5" fill="#0f172a"/><circle cx="94.5" cy="68.5" r="1.5" fill="#fff"/>`;

  const wingLeft = mood === 'happy' || mood === 'wave'
    ? `<path d="M30 82 C16 58, 22 44, 34 52 C40 60, 44 74, 46 88 Z" fill="#0f172a"/>`
    : `<path d="M32 76 C24 96, 36 118, 52 114 C44 102, 40 88, 44 76 Z" fill="#0f172a"/>`;

  const wingRight = mood === 'happy'
    ? `<path d="M120 82 C134 58, 128 44, 116 52 C110 60, 106 74, 104 88 Z" fill="#0f172a"/>`
    : `<path d="M118 76 C126 96, 114 118, 98 114 C106 102, 110 88, 106 76 Z" fill="#0f172a"/>`;

  return `
  <svg viewBox="0 0 150 150" xmlns="http://www.w3.org/2000/svg">
    <circle cx="75" cy="86" r="46" fill="#1e293b"/>
    <ellipse cx="75" cy="100" rx="29" ry="27" fill="#f8fafc"/>
    ${wingLeft}
    ${wingRight}
    ${eyes}
    <polygon points="75,77 69,87 81,87" fill="#f59e0b"/>
    <!-- Milliy o'zbek do'ppisi -->
    <path d="M44 52 L75 30 L106 52 L100 62 Q75 56 50 62 Z" fill="#0f172a"/>
    <path d="M48 52 L75 35 L102 52" fill="none" stroke="#f8fafc" stroke-width="1.8" stroke-dasharray="4 3"/>
    <path d="M58 55 Q62 48 66 55 Q62 58 58 55 Z" fill="#f8fafc"/>
    <path d="M72 49 Q75 42 78 49 Q75 52 72 49 Z" fill="#f8fafc"/>
    <path d="M84 55 Q88 48 92 55 Q88 58 84 55 Z" fill="#f8fafc"/>
  </svg>`;
}

// Web Audio API orqali oddiy tovush effektlari
function playTone(type) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    if (type === 'correct') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.14);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.28);
      osc.start(now);
      osc.stop(now + 0.3);
    } else if (type === 'wrong') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.linearRampToValueAtTime(150, now + 0.18);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.25);
    } else if (type === 'win') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.1);
      osc.frequency.setValueAtTime(783.99, now + 0.2);
      osc.frequency.setValueAtTime(1046.5, now + 0.3);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.55);
      osc.start(now);
      osc.stop(now + 0.56);
    }
  } catch { /* Silent fallback */ }
}

// Confetti effekti
function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ['#0ea5e9', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];
  const pieces = Array.from({ length: 65 }, () => ({
    x: Math.random() * canvas.width,
    y: -10 - Math.random() * 120,
    w: 6 + Math.random() * 6,
    h: 8 + Math.random() * 8,
    c: colors[Math.floor(Math.random() * colors.length)],
    vy: 3 + Math.random() * 4,
    vx: -2 + Math.random() * 4,
    rot: Math.random() * Math.PI
  }));

  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += 0.08;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.c;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    frame++;
    if (frame < 75) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  draw();
}

// Mavzu (Dark / Light)
function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  const icon = document.getElementById('theme-icon');
  if (state.theme === 'dark') {
    icon.innerHTML = '<circle cx="12" cy="12" r="5" fill="currentColor"/><path stroke="currentColor" stroke-width="2" d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72l1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>';
  } else {
    icon.innerHTML = '<path fill="currentColor" d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
  }
}

// UI yangilash
function updateHeaderStats() {
  document.getElementById('xp-count').textContent = state.xp;
  document.getElementById('streak-count').textContent = state.streak;
  document.getElementById('hearts-count').textContent = state.hearts;
  document.getElementById('lesson-hearts').textContent = state.hearts;
}

function renderSkillTree() {
  const container = document.getElementById('skill-tree');
  container.innerHTML = '';
  const pattern = ['center', 'left', 'center', 'right', 'center'];

  LESSONS.forEach((lesson, idx) => {
    const isCompleted = state.completedLessons.includes(lesson.id);
    const isUnlocked = idx === 0 || state.completedLessons.includes(LESSONS[idx - 1].id);
    const wrap = document.createElement('div');
    wrap.className = `skill-node-wrap ${pattern[idx % pattern.length]}`;

    const btn = document.createElement('button');
    btn.className = `skill-node ${isCompleted ? 'completed' : ''} ${!isUnlocked ? 'locked' : ''}`;
    btn.style.background = isUnlocked ? lesson.color : '';
    btn.innerHTML = isUnlocked ? `<span>${idx + 1}</span>` : `<span>🔒</span>`;
    btn.disabled = !isUnlocked;
    btn.onclick = () => startLesson(lesson);

    const lbl = document.createElement('div');
    lbl.className = 'skill-label';
    lbl.textContent = lesson.title;

    const sub = document.createElement('div');
    sub.className = 'skill-sub';
    sub.textContent = lesson.subtitle;

    wrap.append(btn, lbl, sub);
    container.appendChild(wrap);
  });

  document.getElementById('progress-badge').textContent =
    `${state.completedLessons.length} / ${LESSONS.length}`;
}

function renderProfile() {
  const level = Math.floor(state.xp / 100) + 1;
  const xpInLevel = state.xp % 100;
  document.getElementById('profile-mascot').innerHTML = getMascotSVG('happy');
  document.getElementById('profile-level').textContent = `${level}-bosqich`;
  document.getElementById('profile-xp-bar').style.width = `${xpInLevel}%`;
  document.getElementById('profile-xp-next').textContent = `Keyingi darajagacha ${100 - xpInLevel} XP`;
  document.getElementById('stat-xp').textContent = state.xp;
  document.getElementById('stat-streak').textContent = state.streak;
  document.getElementById('stat-completed').textContent = state.completedLessons.length;
  document.getElementById('stat-hearts').textContent = `${state.hearts}/5`;
}

function renderAchievements() {
  const badges = [
    { icon: '🚀', title: 'Birinchi qadam', desc: '1-darsni tugatish', unlocked: state.completedLessons.length >= 1 },
    { icon: '🔥', title: 'Olovli seriya', desc: 'Kamida 1 kunlik streak', unlocked: state.streak >= 1 },
    { icon: '💎', title: 'XP Yig'uvchi', desc: '100 XP to'plash', unlocked: state.xp >= 100 },
    { icon: '👑', title: 'Python Ustasi', desc: 'Barcha 5 darsni tugatish', unlocked: state.completedLessons.length >= LESSONS.length }
  ];

  const list = document.getElementById('badges-list');
  list.innerHTML = badges.map(b => `
    <div class="badge-item ${b.unlocked ? '' : 'locked'}">
      <div class="badge-icon">${b.icon}</div>
      <div class="badge-info">
        <strong>${b.title}</strong>
        <small>${b.desc}</small>
      </div>
      <span>${b.unlocked ? '✅' : '🔒'}</span>
    </div>
  `).join('');

  const leaders = [
    { name: 'Jasur', xp: 340, me: false },
    { name: 'Malika', xp: 265, me: false },
    { name: 'Siz', xp: state.xp, me: true },
    { name: 'Azizbek', xp: 110, me: false }
  ].sort((a, b) => b.xp - a.xp);

  document.getElementById('leaderboard-list').innerHTML = leaders.map((l, i) => `
    <div class="leader-item ${l.me ? 'me' : ''}">
      <div class="leader-rank">${i + 1}</div>
      <div class="badge-info"><strong>${l.name}</strong></div>
      <strong>${l.xp} XP</strong>
    </div>
  `).join('');
}

// Darsni boshlash
function startLesson(lesson) {
  if (state.hearts <= 0) {
    alert("Jonlaringiz tugadi! Profil bo'limidan jonlarni tiklang.");
    return;
  }
  currentLesson = lesson;
  currentQIndex = 0;
  earnedXpInSession = 0;
  document.getElementById('lesson-modal').classList.remove('hidden');
  renderQuestion();
}

function renderQuestion() {
  const q = currentLesson.questions[currentQIndex];
  selectedOption = null;
  builtTokens = [];
  answerChecked = false;

  const pct = (currentQIndex / currentLesson.questions.length) * 100;
  document.getElementById('lesson-progress-fill').style.width = `${pct}%`;
  document.getElementById('lesson-mascot').innerHTML = getMascotSVG('wave');
  document.getElementById('lesson-speech').textContent =
    currentQIndex === 0 ? currentLesson.theory : 'Yana bir mashq! Diqqat bilan yeching.';

  document.getElementById('question-prompt').textContent = q.prompt;
  const codeBox = document.getElementById('question-code');
  if (q.code) {
    codeBox.textContent = q.code;
    codeBox.classList.remove('hidden');
  } else {
    codeBox.classList.add('hidden');
  }

  const area = document.getElementById('interactive-area');
  area.innerHTML = '';

  const checkBtn = document.getElementById('check-btn');
  checkBtn.textContent = 'Tekshirish';
  checkBtn.className = 'btn btn-primary full';
  checkBtn.disabled = true;

  const fb = document.getElementById('feedback-bar');
  fb.className = 'feedback-bar';
  document.getElementById('feedback-content').classList.add('hidden');

  if (q.type === 'mcq') {
    const list = document.createElement('div');
    list.className = 'options-list';
    q.options.forEach((opt, i) => {
      const b = document.createElement('button');
      b.className = 'option-btn';
      b.textContent = opt;
      b.onclick = () => {
        if (answerChecked) return;
        list.querySelectorAll('.option-btn').forEach(el => el.classList.remove('selected'));
        b.classList.add('selected');
        selectedOption = i;
        checkBtn.disabled = false;
      };
      list.appendChild(b);
    });
    area.appendChild(list);
  } else if (q.type === 'build') {
    const preview = document.createElement('div');
    preview.className = 'build-preview';
    preview.id = 'build-preview';
    preview.textContent = q.template;

    const wrap = document.createElement('div');
    wrap.className = 'tokens-wrap';
    q.tokens.forEach((tok) => {
      const chip = document.createElement('button');
      chip.className = 'token-chip';
      chip.textContent = tok;
      chip.onclick = () => {
        if (answerChecked) return;
        const idx = builtTokens.indexOf(tok);
        if (idx >= 0) {
          builtTokens.splice(idx, 1);
          chip.classList.remove('used');
        } else if (builtTokens.length < q.answerTokens.length) {
          builtTokens.push(tok);
          chip.classList.add('used');
        }
        let tpl = q.template;
        builtTokens.forEach(t => { tpl = tpl.replace('____', t); });
        preview.textContent = tpl;
        checkBtn.disabled = builtTokens.length !== q.answerTokens.length;
      };
      wrap.appendChild(chip);
    });
    area.append(preview, wrap);
  } else if (q.type === 'fix') {
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'fix-input';
    input.id = 'fix-input';
    input.placeholder = q.placeholder || 'Kodni kiriting...';
    input.autocomplete = 'off';
    input.spellcheck = false;
    input.oninput = () => {
      if (answerChecked) return;
      checkBtn.disabled = input.value.trim().length === 0;
    };
    area.appendChild(input);
  }
}

function handleCheckOrNext() {
  const q = currentLesson.questions[currentQIndex];
  const checkBtn = document.getElementById('check-btn');
  const fbBar = document.getElementById('feedback-bar');
  const fbContent = document.getElementById('feedback-content');
  const fbTitle = document.getElementById('feedback-title');
  const fbDesc = document.getElementById('feedback-desc');

  if (!answerChecked) {
    let isCorrect = false;
    if (q.type === 'mcq') {
      isCorrect = selectedOption === q.answer;
    } else if (q.type === 'build') {
      isCorrect = JSON.stringify(builtTokens) === JSON.stringify(q.answerTokens);
    } else if (q.type === 'fix') {
      const val = document.getElementById('fix-input').value.trim().replace(/\s+/g, ' ');
      isCorrect = q.accepted.some(a => a.trim().replace(/\s+/g, ' ') === val);
    }

    answerChecked = true;
    fbContent.classList.remove('hidden');

    if (isCorrect) {
      playTone('correct');
      launchConfetti();
      state.xp += 10;
      earnedXpInSession += 10;
      fbBar.classList.add('correct');
      fbTitle.textContent = "Barakalla! To'g'ri javob!";
      fbDesc.textContent = q.explanation;
      checkBtn.className = 'btn btn-success full';
      document.getElementById('lesson-mascot').innerHTML = getMascotSVG('happy');
      document.getElementById('lesson-speech').textContent = 'Zo‘r ketayapsiz!';
    } else {
      playTone('wrong');
      state.hearts = Math.max(0, state.hearts - 1);
      fbBar.classList.add('wrong');
      fbTitle.textContent = "Xatolik! Lekin taslim bo'lmang.";
      fbDesc.textContent = q.explanation;
      checkBtn.className = 'btn btn-danger full';
      document.getElementById('lesson-mascot').innerHTML = getMascotSVG('sad');
      document.getElementById('lesson-speech').textContent = 'Keyingi safar albatta topasiz!';
      document.getElementById('lesson-modal').classList.add('shake');
      setTimeout(() => document.getElementById('lesson-modal').classList.remove('shake'), 380);
    }

    saveState();
    updateHeaderStats();
    checkBtn.textContent = currentQIndex < currentLesson.questions.length - 1 ? 'Keyingisi' : 'Yakunlash';
  } else {
    if (state.hearts <= 0) {
      document.getElementById('lesson-modal').classList.add('hidden');
      alert("Jonlaringiz tugadi. Profil bo'limidan jonlarni tiklab davom eting.");
      return;
    }
    if (currentQIndex < currentLesson.questions.length - 1) {
      currentQIndex++;
      renderQuestion();
    } else {
      finishLesson();
    }
  }
}

function finishLesson() {
  document.getElementById('lesson-modal').classList.add('hidden');
  if (!state.completedLessons.includes(currentLesson.id)) {
    state.completedLessons.push(currentLesson.id);
    state.xp += currentLesson.xpReward;
    earnedXpInSession += currentLesson.xpReward;
  }
  const today = new Date().toISOString().slice(0, 10);
  if (state.lastStudyDate !== today) {
    state.streak += 1;
    state.lastStudyDate = today;
  }
  saveState();
  updateHeaderStats();
  renderSkillTree();
  renderProfile();
  renderAchievements();

  playTone('win');
  launchConfetti();
  document.getElementById('result-mascot').innerHTML = getMascotSVG('happy');
  document.getElementById('result-xp').textContent = `+${earnedXpInSession} XP`;
  document.getElementById('result-modal').classList.remove('hidden');
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('home-mascot').innerHTML = getMascotSVG('wave');
  applyTheme();
  updateHeaderStats();
  renderSkillTree();
  renderProfile();
  renderAchievements();

  // Tabs
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`view-${btn.dataset.tab}`).classList.add('active');
    };
  });

  // Theme toggle
  document.getElementById('theme-toggle').onclick = () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
  };

  // Lesson buttons
  document.getElementById('check-btn').onclick = handleCheckOrNext;
  document.getElementById('close-lesson-btn').onclick = () => {
    document.getElementById('lesson-modal').classList.add('hidden');
  };
  document.getElementById('result-done-btn').onclick = () => {
    document.getElementById('result-modal').classList.add('hidden');
  };

  // Profile actions
  document.getElementById('restore-hearts-btn').onclick = () => {
    state.hearts = 5;
    saveState();
    updateHeaderStats();
    renderProfile();
  };
  document.getElementById('reset-progress-btn').onclick = () => {
    if (confirm("Barcha progressni o'chirib, noldan boshlashni xohlaysizmi?")) {
      state = { ...DEFAULT_STATE, theme: state.theme };
      saveState();
      updateHeaderStats();
      renderSkillTree();
      renderProfile();
      renderAchievements();
    }
  };

  // PWA Service Worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {});
  }
});
