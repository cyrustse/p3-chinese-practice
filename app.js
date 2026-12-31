import { QUESTIONS, PASSAGES, STRAND_META } from './questions.js';

const STORAGE_KEYS = {
  stars: 'p3_chi_stars',
  streak: 'p3_chi_streak',
  wrongIds: 'p3_chi_wrong_ids'
};

const state = {
  mode: 'comprehensive', // 'comprehensive' | 'topic' | 'wrong'
  selectedStrand: 'vocab',
  stars: Number(localStorage.getItem(STORAGE_KEYS.stars) || 0),
  streak: Number(localStorage.getItem(STORAGE_KEYS.streak) || 0),
  wrongIds: JSON.parse(localStorage.getItem(STORAGE_KEYS.wrongIds) || '[]'),
  list: [],
  currentIndex: 0,
  answered: false,
  selectedChoice: null,
  sessionResults: []
};

const el = {
  starCount: document.getElementById('starCount'),
  streakCount: document.getElementById('streakCount'),
  wrongCountBadge: document.getElementById('wrongCountBadge'),
  navWrongBadge: document.getElementById('navWrongBadge'),
  topicPanel: document.getElementById('topicPanel'),
  strandTabs: document.getElementById('strandTabs'),
  strandNotesCard: document.getElementById('strandNotesCard'),
  questionArea: document.getElementById('questionArea'),
  printModal: document.getElementById('printModal'),
  printArea: document.getElementById('print-area'),
  canvas: document.getElementById('tianzigeCanvas')
};

function saveStats() {
  localStorage.setItem(STORAGE_KEYS.stars, String(state.stars));
  localStorage.setItem(STORAGE_KEYS.streak, String(state.streak));
  localStorage.setItem(STORAGE_KEYS.wrongIds, JSON.stringify(state.wrongIds));
  renderHeaderStats();
}

function renderHeaderStats() {
  el.starCount.textContent = state.stars;
  el.streakCount.textContent = state.streak;
  el.wrongCountBadge.textContent = state.wrongIds.length;
  el.navWrongBadge.textContent = state.wrongIds.length;
}

function buildQuestionList() {
  if (state.mode === 'comprehensive') {
    state.list = QUESTIONS.filter((q) => q.inComprehensive);
  } else if (state.mode === 'topic') {
    state.list = QUESTIONS.filter((q) => q.strand === state.selectedStrand);
  } else {
    state.list = QUESTIONS.filter((q) => state.wrongIds.includes(q.id));
  }
  state.currentIndex = 0;
  state.answered = false;
  state.selectedChoice = null;
  state.sessionResults = [];
}

function switchMode(mode) {
  state.mode = mode;
  document.querySelectorAll('.nav-btn[data-mode]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === mode);
  });

  if (mode === 'topic') {
    el.topicPanel.classList.remove('hidden');
    renderTopicPanel();
  } else {
    el.topicPanel.classList.add('hidden');
  }

  buildQuestionList();
  renderCurrentQuestion();
}

function renderTopicPanel() {
  el.strandTabs.innerHTML = Object.values(STRAND_META)
    .map(
      (s) => `
      <button class="strand-btn ${s.id === state.selectedStrand ? 'active' : ''}" data-strand="${s.id}">
        ${s.icon} ${s.label}
      </button>
    `
    )
    .join('');

  el.strandTabs.querySelectorAll('.strand-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedStrand = btn.dataset.strand;
      renderTopicPanel();
      buildQuestionList();
      renderCurrentQuestion();
    });
  });

  const meta = STRAND_META[state.selectedStrand];
  el.strandNotesCard.innerHTML = `
    <h3>${meta.icon} ${meta.label}｜溫習重點小貼士</h3>
    <ul>
      ${meta.notes.map((n) => `<li>${n}</li>`).join('')}
    </ul>
  `;
}

function speakText(text) {
  if (!('speechSynthesis' in window)) {
    alert('你而家用緊嘅瀏覽器暫時未支援語音朗讀功能。');
    return;
  }
  window.speechSynthesis.cancel();
  const clean = text.replace(/＿＿＿/g, ' 什麼 ').replace(/□/g, ' 什麼 ');
  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang = 'zh-HK';
  utter.rate = 0.92;
  window.speechSynthesis.speak(utter);
}

function formatAnswerText(q) {
  if (q.type === 'text') return q.answers[0];
  return String(q.answer);
}

function renderCurrentQuestion() {
  if (state.list.length === 0) {
    if (state.mode === 'wrong') {
      el.questionArea.innerHTML = `
        <div class="summary-card">
          <div style="font-size:3rem">🎉</div>
          <h2>錯題重溫本暫時清空！</h2>
          <p style="color:#64748b;margin:10px 0 20px;">暫時冇錯題需要重溫，做得非常好！</p>
          <button class="btn-primary" id="backToCompBtn">去做綜合 25 題練習</button>
        </div>
      `;
      document.getElementById('backToCompBtn').addEventListener('click', () => switchMode('comprehensive'));
    }
    return;
  }

  if (state.currentIndex >= state.list.length) {
    renderSummary();
    return;
  }

  const q = state.list[state.currentIndex];
  const meta = STRAND_META[q.strand];
  const total = state.list.length;
  const pct = Math.round(((state.currentIndex + (state.answered ? 1 : 0)) / total) * 100);

  let passageHtml = '';
  if (q.passageId && PASSAGES[q.passageId]) {
    const p = PASSAGES[q.passageId];
    passageHtml = `
      <div class="passage-box">
        <div class="passage-header">
          <div>
            <span class="passage-title">${p.title}</span>
            <span class="passage-tag">${p.tag}</span>
          </div>
          <button class="tts-btn" id="readPassageBtn" title="朗讀文章">🔊 朗讀文章</button>
        </div>
        <div class="passage-body">
          ${p.paragraphs.map((para) => `<p>${para}</p>`).join('')}
        </div>
      </div>
    `;
  }

  let inputHtml = '';
  if (q.type === 'choice') {
    const letters = ['A', 'B', 'C', 'D'];
    inputHtml = `
      <div class="options-grid" id="optionsGrid">
        ${q.options
          .map(
            (opt, idx) => `
          <button class="option-btn" data-val="${opt}">
            <span class="opt-letter">${letters[idx]}</span>
            <span style="flex:1;">${opt}</span>
            <span class="tts-btn opt-tts-btn" data-say="${opt}" title="廣東話讀出選項" style="margin-left:auto;padding:4px 10px;font-size:0.85rem;">🔊 讀答案</span>
          </button>
        `
          )
          .join('')}
      </div>
    `;
  } else if (q.type === 'text') {
    inputHtml = `
      <div class="input-row">
        <input type="text" id="textInput" class="text-input" placeholder="${q.placeholder || '輸入答案'}" />
      </div>
    `;
  }

  el.questionArea.innerHTML = `
    <div class="q-top-bar">
      <div class="topic-badges">
        <span class="strand-badge" style="background:${meta.bg};color:${meta.color}">${meta.icon} ${q.strandLabel}</span>
        <span class="unit-badge">${q.topic}</span>
      </div>
      <div class="q-counter">第 ${state.currentIndex + 1} / ${total} 題</div>
    </div>
    <div class="progress-track">
      <div class="progress-fill" style="width:${pct}%"></div>
    </div>

    ${passageHtml}

    <div class="q-header-row">
      <div class="q-prompt">${q.prompt}</div>
      <button class="tts-btn" id="ttsBtn" title="廣東話讀題">🔊 讀題</button>
    </div>

    ${inputHtml}

    <div class="action-row">
      <button class="btn-primary" id="submitBtn">提交答案 ✓</button>
      <button class="btn-secondary hidden" id="nextBtn">
        ${state.currentIndex + 1 < total ? '下一題 →' : '查看成績單 🏆'}
      </button>
    </div>

    <div id="feedbackBox" class="feedback-box hidden"></div>
  `;

  document.getElementById('ttsBtn').addEventListener('click', () => speakText(q.prompt));
  const readPassageBtn = document.getElementById('readPassageBtn');
  if (readPassageBtn && q.passageId) {
    const p = PASSAGES[q.passageId];
    readPassageBtn.addEventListener('click', () => speakText(p.title + '。' + p.paragraphs.join(' ')));
  }

  if (q.type === 'choice') {
    document.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const tts = e.target.closest('.opt-tts-btn');
        if (tts) {
          e.stopPropagation();
          speakText(tts.dataset.say);
          return;
        }
        if (state.answered) return;
        state.selectedChoice = btn.dataset.val;
        document.querySelectorAll('.option-btn').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });
  } else {
    const inp = document.getElementById('textInput');
    if (inp) {
      inp.focus();
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !state.answered) handleSubmit();
      });
    }
  }

  document.getElementById('submitBtn').addEventListener('click', handleSubmit);
  document.getElementById('nextBtn').addEventListener('click', () => {
    state.currentIndex += 1;
    state.answered = false;
    state.selectedChoice = null;
    renderCurrentQuestion();
  });
}

function handleSubmit() {
  if (state.answered) return;
  const q = state.list[state.currentIndex];
  let isCorrect = false;

  if (q.type === 'choice') {
    if (!state.selectedChoice) {
      alert('請先揀一個答案呀！');
      return;
    }
    isCorrect = state.selectedChoice === q.answer;
    document.querySelectorAll('.option-btn').forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.val === q.answer) btn.classList.add('correct');
      else if (btn.dataset.val === state.selectedChoice && !isCorrect) btn.classList.add('wrong');
    });
  } else if (q.type === 'text') {
    const val = document.getElementById('textInput').value.trim();
    if (val === '') {
      alert('請輸入答案！');
      return;
    }
    isCorrect = q.answers.includes(val);
    document.getElementById('textInput').disabled = true;
  }

  state.answered = true;
  state.sessionResults.push({ id: q.id, strand: q.strand, correct: isCorrect });

  if (isCorrect) {
    state.stars += 1;
    state.streak += 1;
    if (state.mode === 'wrong') {
      state.wrongIds = state.wrongIds.filter((id) => id !== q.id);
    }
  } else {
    state.streak = 0;
    if (!state.wrongIds.includes(q.id)) {
      state.wrongIds.push(q.id);
    }
  }
  saveStats();

  const fb = document.getElementById('feedbackBox');
  fb.classList.remove('hidden', 'ok', 'no');
  fb.classList.add(isCorrect ? 'ok' : 'no');
  const praise =
    state.streak >= 3
      ? `🌟 好犀利！連對 ${state.streak} 題，加 1 粒星！`
      : '🎉 答啱喇！做得好好，加 1 粒星！';

  fb.innerHTML = `
    <div class="feedback-title" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
      <span>${isCorrect ? praise : `💡 差少少呀！正確答案係：${formatAnswerText(q)}`}</span>
      <button class="tts-btn" id="ttsAnswerBtn" title="廣東話讀答案">🔊 讀答案</button>
    </div>
    <div><strong>語文解析：</strong></div>
    <ol class="steps-list">
      ${q.steps.map((s) => `<li>${s}</li>`).join('')}
    </ol>
  `;

  document.getElementById('ttsAnswerBtn').addEventListener('click', () => {
    speakText(`正確答案係：${formatAnswerText(q)}。${q.steps.join('。')}`);
  });

  document.getElementById('submitBtn').classList.add('hidden');
  document.getElementById('nextBtn').classList.remove('hidden');
}

function renderSummary() {
  const total = state.sessionResults.length;
  const correctCount = state.sessionResults.filter((r) => r.correct).length;
  const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  let msg = '繼續努力，多讀多寫同溫習錯題一定會越做越好！💪';
  if (pct >= 90) msg = '太出色喇！小三中文難唔到你！🏆';
  else if (pct >= 75) msg = '表現好好！睇返答錯嘅題目就更完美！🌟';

  const breakdownHtml = Object.values(STRAND_META)
    .map((meta) => {
      const items = state.sessionResults.filter((r) => r.strand === meta.id);
      if (items.length === 0) return '';
      const ok = items.filter((r) => r.correct).length;
      return `
        <div class="breakdown-item">
          <div style="font-weight:800;color:${meta.color}">${meta.icon} ${meta.label}</div>
          <div style="font-size:1.1rem;font-weight:700;margin-top:4px">${ok} / ${items.length} 題答對</div>
        </div>
      `;
    })
    .join('');

  el.questionArea.innerHTML = `
    <div class="summary-card">
      <div style="font-size:3rem">${pct >= 80 ? '🏆' : '🌟'}</div>
      <h2>練習完成！</h2>
      <div class="summary-score">${correctCount} / ${total}</div>
      <p style="font-weight:700;color:#475569;margin-bottom:14px">${msg}</p>
      <div class="strand-breakdown">${breakdownHtml}</div>
      <div class="action-row" style="justify-content:center">
        <button class="btn-primary" id="retryBtn">🔄 再做一次</button>
        ${state.wrongIds.length > 0 ? `<button class="btn-secondary" id="goWrongBtn">📕 去錯題重溫本 (${state.wrongIds.length})</button>` : ''}
      </div>
    </div>
  `;

  document.getElementById('retryBtn').addEventListener('click', () => {
    buildQuestionList();
    renderCurrentQuestion();
  });
  const goWrongBtn = document.getElementById('goWrongBtn');
  if (goWrongBtn) {
    goWrongBtn.addEventListener('click', () => switchMode('wrong'));
  }
}

// ================= 田字格練字板 =================
function initTianzigePad() {
  const canvas = el.canvas;
  const ctx = canvas.getContext('2d');
  let drawing = false;
  let penColor = '#0f172a';
  let isEraser = false;

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }

  canvas.addEventListener('pointerdown', (e) => {
    drawing = true;
    canvas.setPointerCapture(e.pointerId);
    const pos = getPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!drawing) return;
    const pos = getPos(e);
    if (isEraser) {
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = 20;
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
      ctx.restore();
    } else {
      ctx.strokeStyle = penColor;
      ctx.lineWidth = 4;
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    }
  });

  const stop = () => {
    drawing = false;
    ctx.closePath();
  };
  canvas.addEventListener('pointerup', stop);
  canvas.addEventListener('pointercancel', stop);

  document.querySelectorAll('.color-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      isEraser = false;
      penColor = dot.dataset.color;
      document.querySelectorAll('.color-dot').forEach((d) => d.classList.remove('active'));
      dot.classList.add('active');
      document.getElementById('eraserBtn').classList.remove('active');
    });
  });

  document.getElementById('eraserBtn').addEventListener('click', (e) => {
    isEraser = !isEraser;
    e.currentTarget.classList.toggle('active', isEraser);
  });

  document.getElementById('clearCanvasBtn').addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  });
}

// ================= A4 列印試卷 =================
function generatePrintSheet(withAnswers) {
  const compQuestions = QUESTIONS.filter((q) => q.inComprehensive);
  const letters = ['A', 'B', 'C', 'D'];
  let lastPassageId = null;

  const qHtml = compQuestions
    .map((q, idx) => {
      let passageBlock = '';
      if (q.passageId && q.passageId !== lastPassageId && PASSAGES[q.passageId]) {
        lastPassageId = q.passageId;
        const p = PASSAGES[q.passageId];
        passageBlock = `
          <div class="print-passage">
            <h3>閱讀文章：${p.title}</h3>
            ${p.paragraphs.map((para) => `<p>${para}</p>`).join('')}
          </div>
        `;
      }

      let body = '';
      if (q.type === 'choice') {
        body = `<div class="print-options">${q.options.map((o, i) => `<div>${letters[i]}. ${o}</div>`).join('')}</div>`;
      } else {
        body = `<div class="print-blank">答：____________________</div>`;
      }

      return `
        ${passageBlock}
        <div class="print-q">
          <div class="print-q-title">${idx + 1}. [${q.topic}] ${q.prompt}</div>
          ${body}
        </div>
      `;
    })
    .join('');

  let ansHtml = '';
  if (withAnswers) {
    ansHtml = `
      <div class="page-break"></div>
      <div class="print-header">
        <h1>香港小學三年級中國語文科綜合練習卷（參考答案及解析）</h1>
      </div>
      ${compQuestions
        .map(
          (q, idx) => `
        <div class="print-q">
          <div class="print-q-title">${idx + 1}. 答案：${formatAnswerText(q)}</div>
          <div style="font-size:10.5pt;color:#333;">解析：${q.steps.join(' ')}</div>
        </div>
      `
        )
        .join('')}
    `;
  }

  el.printArea.innerHTML = `
    <div class="print-header">
      <h1>香港小學三年級中國語文科綜合練習卷</h1>
      <div class="print-meta">
        <span>姓名：____________</span>
        <span>日期：____ 年 ____ 月 ____ 日</span>
        <span>得分：______ / ${compQuestions.length}</span>
      </div>
    </div>
    ${qHtml}
    ${ansHtml}
  `;

  el.printModal.classList.add('hidden');
  setTimeout(() => window.print(), 150);
}

// ================= 初始化 =================
document.querySelectorAll('.nav-btn[data-mode]').forEach((btn) => {
  btn.addEventListener('click', () => switchMode(btn.dataset.mode));
});

document.getElementById('openPrintModalBtn').addEventListener('click', () => {
  el.printModal.classList.remove('hidden');
});
document.getElementById('closePrintModalBtn').addEventListener('click', () => {
  el.printModal.classList.add('hidden');
});
document.getElementById('printStudentBtn').addEventListener('click', () => generatePrintSheet(false));
document.getElementById('printTeacherBtn').addEventListener('click', () => generatePrintSheet(true));

renderHeaderStats();
buildQuestionList();
renderCurrentQuestion();
initTianzigePad();
