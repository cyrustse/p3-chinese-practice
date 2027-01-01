import { QUESTIONS, PASSAGES, STRAND_META } from './questions.js';
import { STAGES, CHALLENGES, TRICKY_CHARS, IDIOM_CARDS } from './stages-data.js';
import { playSfx, setSfxEnabled, isSfxEnabled, speakCantonese } from './audio-engine.js';

const STORAGE = {
  stars: 'p3_chi_stars',
  streak: 'p3_chi_streak',
  badges: 'p3_chi_badges',
  stageScores: 'p3_chi_stage_scores',
  wrongIds: 'p3_chi_wrong_ids',
  dailyDates: 'p3_chi_daily_dates',
  seenIds: 'p3_chi_seen_ids'
};

const state = {
  view: 'map', // 'map' | 'play' | 'daily' | 'bank' | 'studio' | 'badges' | 'wrong'
  stars: Number(localStorage.getItem(STORAGE.stars) || 0),
  streak: Number(localStorage.getItem(STORAGE.streak) || 0),
  badges: JSON.parse(localStorage.getItem(STORAGE.badges) || '[]'),
  stageScores: JSON.parse(localStorage.getItem(STORAGE.stageScores) || '{}'),
  wrongIds: JSON.parse(localStorage.getItem(STORAGE.wrongIds) || '[]'),
  dailyDates: JSON.parse(localStorage.getItem(STORAGE.dailyDates) || '[]'),
  seenIds: JSON.parse(localStorage.getItem(STORAGE.seenIds) || '[]'),

  // Adventure Island / Daily 30 / Wrong Review gameplay state
  playMode: 'stage', // 'stage' | 'daily' | 'wrong'
  activeStage: null, // stage object or null
  playList: [],
  playIdx: 0,
  playAnswered: false,
  sessionCorrect: 0,
  dailySessionResults: [],
  selectedChoice: null,
  typoPickedIndex: null,
  typoFixChoice: null,
  idiomPicked: [], // [{ tileIdx, char }]
  sortSelectedItem: null,
  sortPlacements: {}, // itemId -> binId
  orderPicked: [], // [{ poolIdx, text }]

  // Classic 180-Question Bank state
  bankMode: 'comprehensive', // 'comprehensive' | 'topic'
  selectedStrand: 'vocab',
  bankList: [],
  bankIdx: 0,
  bankAnswered: false,
  bankSelectedChoice: null,
  bankSessionResults: [],

  // Studio Tracing state
  traceCharIdx: 0,
  traceGhostVisible: true
};

const el = {
  starCount: document.getElementById('starCount'),
  streakCount: document.getElementById('streakCount'),
  badgeCount: document.getElementById('badgeCount'),
  wrongBadge: document.getElementById('wrongBadge'),
  sfxToggleBtn: document.getElementById('sfxToggleBtn'),

  viewMap: document.getElementById('view-map'),
  viewPlay: document.getElementById('view-play'),
  viewBank: document.getElementById('view-bank'),
  viewStudio: document.getElementById('view-studio'),
  viewBadges: document.getElementById('view-badges'),

  dailyChallengeCard: document.getElementById('dailyChallengeCard'),
  stagesGrid: document.getElementById('stagesGrid'),
  arenaCard: document.getElementById('arenaCard'),
  badgesGrid: document.getElementById('badgesGrid'),

  topicPanel: document.getElementById('topicPanel'),
  strandTabs: document.getElementById('strandTabs'),
  strandNotesCard: document.getElementById('strandNotesCard'),
  questionArea: document.getElementById('questionArea'),
  tianzigeCanvas: document.getElementById('tianzigeCanvas'),

  charPicker: document.getElementById('charPicker'),
  charInfoBar: document.getElementById('charInfoBar'),
  studioTraceCanvas: document.getElementById('studioTraceCanvas'),
  idiomCardsGrid: document.getElementById('idiomCardsGrid'),

  printModal: document.getElementById('printModal'),
  printArea: document.getElementById('print-area')
};

function getTodayKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function saveState() {
  localStorage.setItem(STORAGE.stars, String(state.stars));
  localStorage.setItem(STORAGE.streak, String(state.streak));
  localStorage.setItem(STORAGE.badges, JSON.stringify(state.badges));
  localStorage.setItem(STORAGE.stageScores, JSON.stringify(state.stageScores));
  localStorage.setItem(STORAGE.wrongIds, JSON.stringify(state.wrongIds));
  localStorage.setItem(STORAGE.dailyDates, JSON.stringify(state.dailyDates));
  localStorage.setItem(STORAGE.seenIds, JSON.stringify(state.seenIds));
  renderHUD();
}

function renderHUD() {
  el.starCount.textContent = state.stars;
  el.streakCount.textContent = state.streak;
  el.badgeCount.textContent = state.badges.length;
  el.wrongBadge.textContent = state.wrongIds.length;
}

function switchView(view) {
  state.view = view;
  document.querySelectorAll('.nav-btn[data-view]').forEach((b) => {
    b.classList.toggle('active', b.dataset.view === view);
  });

  el.viewMap.classList.toggle('hidden', view !== 'map');
  el.viewPlay.classList.toggle('hidden', view !== 'play' && view !== 'wrong' && view !== 'daily');
  el.viewBank.classList.toggle('hidden', view !== 'bank');
  el.viewStudio.classList.toggle('hidden', view !== 'studio');
  el.viewBadges.classList.toggle('hidden', view !== 'badges');

  if (view === 'map') renderMap();
  if (view === 'badges') renderBadges();
  if (view === 'daily') startDailyChallenge();
  if (view === 'bank') {
    resizeTianzigeCanvas();
    if (state.bankList.length === 0) {
      buildBankList();
      renderBankQuestion();
    }
  }
  if (view === 'studio') {
    resizeStudioTraceCanvas();
    updateTraceBackground();
  }
  if (view === 'wrong') {
    startWrongReview();
  }
}

// ================= 1. 探險地圖 & 徽章牆 =================
function renderDailyCard() {
  if (!el.dailyChallengeCard) return;
  const today = getTodayKey();
  const checkedInToday = state.dailyDates.includes(today);
  const totalDays = state.dailyDates.length;
  const seenCount = state.seenIds.length;
  const wrongBankCount = QUESTIONS.filter((q) => state.wrongIds.includes(q.id)).length;

  el.dailyChallengeCard.innerHTML = `
    <div class="daily-hero-left">
      <div class="daily-hero-title">
        <span>📅 每日 30 題挑戰</span>
      </div>
      <div class="daily-hero-desc">
        智能優先抽取錯題（最多 6 題）＋未做過新題目，180 題題庫連續 6 日唔重複！
      </div>
      <div class="daily-status-row">
        <span class="daily-pill ${checkedInToday ? 'done' : ''}">
          ${checkedInToday ? '✅ 今日已打卡' : '📅 今日未打卡'}
        </span>
        <span class="daily-pill streak">🔥 累積打卡 ${totalDays} 天</span>
        <span class="daily-pill">📚 本輪進度 ${seenCount} / ${QUESTIONS.length} 題</span>
        ${wrongBankCount > 0 ? `<span class="daily-pill">📕 待重溫錯題 ${wrongBankCount} 題</span>` : ''}
      </div>
    </div>
    <button class="daily-start-btn" id="startDailyFromMapBtn">
      ${checkedInToday ? '📅 再挑戰今日 30 題 →' : '📅 開始今日 30 題挑戰 →'}
    </button>
  `;

  document.getElementById('startDailyFromMapBtn').addEventListener('click', () => {
    playSfx('click');
    switchView('daily');
  });
}

function renderMap() {
  renderDailyCard();
  el.stagesGrid.innerHTML = STAGES.map((st) => {
    const best = state.stageScores[st.id] || 0;
    const total = CHALLENGES.filter((c) => c.stageId === st.id).length;
    const starsEarned = best >= total ? 3 : best >= 5 ? 2 : best >= 3 ? 1 : 0;
    const starStr = '⭐'.repeat(starsEarned) + '☆'.repeat(3 - starsEarned);
    const hasBadge = state.badges.includes(st.id);

    return `
      <div class="stage-card" style="background:${st.bg}" data-stage="${st.id}">
        <div class="stage-top">
          <div class="stage-icon">${st.icon}</div>
          <div>
            <div class="stage-num" style="color:${st.color}">第 ${st.num} 島 ${hasBadge ? '・🏅已獲徽章' : ''}</div>
            <div class="stage-title">${st.title}</div>
            <div class="stage-sub">${st.subtitle}</div>
          </div>
        </div>
        <div class="stage-footer">
          <div class="stage-stars" title="最高紀錄 ${best}/${total}">${starStr}</div>
          <span class="play-pill">開始闖關 →</span>
        </div>
      </div>
    `;
  }).join('');

  el.stagesGrid.querySelectorAll('.stage-card').forEach((card) => {
    card.addEventListener('click', () => {
      playSfx('click');
      startStage(card.dataset.stage);
    });
  });
}

function renderBadges() {
  el.badgesGrid.innerHTML = STAGES.map((st) => {
    const unlocked = state.badges.includes(st.id);
    return `
      <div class="badge-card ${unlocked ? '' : 'locked'}">
        <div class="badge-emoji">${st.icon}</div>
        <div style="font-weight:900;font-size:1.05rem;">${st.badgeName}</div>
        <div style="font-size:0.84rem;color:#64748b;margin-top:4px;">
          ${unlocked ? '✅ 已解鎖！好犀利！' : `於「${st.title}」答對 5 題解鎖`}
        </div>
      </div>
    `;
  }).join('');
}

// ================= 2. 探險闖關、每日 30 題 & 錯題重溫引擎 =================
function drawDailyQuestions(count = 30) {
  const picked = [];
  const pickedIds = new Set();

  // 1. Prioritize wrongIds from the 180-question bank (up to 6)
  const wrongPool = shuffleArray(QUESTIONS.filter((q) => state.wrongIds.includes(q.id)));
  for (const q of wrongPool.slice(0, 6)) {
    picked.push(q);
    pickedIds.add(q.id);
  }

  // 2. Draw unseen questions
  const need = count - picked.length;
  const unseenPool = shuffleArray(
    QUESTIONS.filter((q) => !state.seenIds.includes(q.id) && !pickedIds.has(q.id))
  );

  if (unseenPool.length >= need) {
    for (const q of unseenPool.slice(0, need)) {
      picked.push(q);
      pickedIds.add(q.id);
    }
  } else {
    // Take all remaining unseen questions, then auto-reset seenIds so the cycle restarts cleanly
    for (const q of unseenPool) {
      picked.push(q);
      pickedIds.add(q.id);
    }
    state.seenIds = [];
    saveState();
    const refillPool = shuffleArray(QUESTIONS.filter((q) => !pickedIds.has(q.id)));
    for (const q of refillPool.slice(0, count - picked.length)) {
      picked.push(q);
      pickedIds.add(q.id);
    }
  }

  return picked;
}

function startDailyChallenge() {
  state.playMode = 'daily';
  state.activeStage = null;
  state.playList = drawDailyQuestions(30);
  state.playIdx = 0;
  state.sessionCorrect = 0;
  state.dailySessionResults = [];
  renderChallenge();
}

function startStage(stageId) {
  state.playMode = 'stage';
  state.activeStage = STAGES.find((s) => s.id === stageId);
  state.playList = CHALLENGES.filter((c) => c.stageId === stageId);
  state.playIdx = 0;
  state.sessionCorrect = 0;
  state.view = 'play';
  el.viewMap.classList.add('hidden');
  el.viewBank.classList.add('hidden');
  el.viewStudio.classList.add('hidden');
  el.viewBadges.classList.add('hidden');
  el.viewPlay.classList.remove('hidden');
  renderChallenge();
}

function startWrongReview() {
  state.playMode = 'wrong';
  state.activeStage = null;
  const wrongChallenges = CHALLENGES.filter((c) => state.wrongIds.includes(c.id));
  const wrongBankQuestions = QUESTIONS.filter((q) => state.wrongIds.includes(q.id));
  state.playList = [...wrongChallenges, ...wrongBankQuestions];
  state.playIdx = 0;
  state.sessionCorrect = 0;

  if (state.playList.length === 0) {
    el.arenaCard.innerHTML = `
      <div style="text-align:center;padding:30px 10px;">
        <div style="font-size:3.2rem">🎉</div>
        <h2 style="margin:10px 0">錯題重溫本暫時清空！</h2>
        <p style="color:#64748b;margin-bottom:18px;">表現非常好！無論係探險島定係 180 題題庫嘅錯題都已經清晒，繼續去冒險啦！</p>
        <div class="action-row">
          <button class="btn-primary" id="emptyBackMapBtn">🗺️ 返回中文探險地圖</button>
          <button class="btn-secondary" id="emptyGoDailyBtn">📅 開始每日 30 題</button>
          <button class="btn-secondary" id="emptyGoBankBtn">📝 去 180 題題庫練習</button>
        </div>
      </div>
    `;
    document.getElementById('emptyBackMapBtn').addEventListener('click', () => switchView('map'));
    document.getElementById('emptyGoDailyBtn').addEventListener('click', () => switchView('daily'));
    document.getElementById('emptyGoBankBtn').addEventListener('click', () => switchView('bank'));
    return;
  }
  renderChallenge();
}

function resetPerChallengeState() {
  state.playAnswered = false;
  state.selectedChoice = null;
  state.typoPickedIndex = null;
  state.typoFixChoice = null;
  state.idiomPicked = [];
  state.sortSelectedItem = null;
  state.sortPlacements = {};
  state.orderPicked = [];
}

function buildPassageHtml(passageId) {
  if (!passageId || !PASSAGES[passageId]) return '';
  const p = PASSAGES[passageId];
  return `
    <div class="passage-box">
      <div class="passage-header">
        <div>
          <span class="passage-title">${p.title}</span>
          <span class="passage-tag">${p.tag}</span>
        </div>
        <button class="tts-btn" id="arenaReadPassageBtn" title="朗讀文章">🔊 朗讀文章</button>
      </div>
      <div class="passage-body">
        ${p.paragraphs.map((para) => `<p>${para}</p>`).join('')}
      </div>
    </div>
  `;
}

function isPunctuation(ch) {
  return /[。，、！？：「」『』；（）《》…]/.test(ch);
}

function renderChallenge() {
  if (state.playIdx >= state.playList.length) {
    renderStageComplete();
    return;
  }

  const c = state.playList[state.playIdx];
  resetPerChallengeState();
  const total = state.playList.length;
  const pct = Math.round((state.playIdx / total) * 100);
  const stageLabel =
    state.playMode === 'daily'
      ? '📅 每日 30 題挑戰'
      : state.activeStage
      ? `${state.activeStage.icon} ${state.activeStage.title}`
      : '📕 錯題重溫（探險島＋題庫）';
  const tagText = c.tag || (c.topic ? `📝 ${c.topic}` : '📚 中文挑戰');

  let interactiveHtml = '';

  if (c.type === 'choice') {
    const letters = ['A', 'B', 'C', 'D'];
    interactiveHtml = `
      ${c.svg ? `<div class="svg-wrap">${c.svg()}</div>` : ''}
      <div class="options-grid">
        ${c.options
          .map(
            (opt, i) => `
          <button class="opt-btn" data-val="${opt}">
            <span class="opt-letter">${letters[i]}</span>
            <span style="flex:1;">${opt}</span>
            <span class="tts-btn opt-tts-btn" data-say="${opt}" title="廣東話讀出選項" style="margin-left:auto;padding:4px 10px;font-size:0.84rem;">🔊 讀答案</span>
          </button>
        `
          )
          .join('')}
      </div>
    `;
  } else if (c.type === 'text') {
    interactiveHtml = `
      <div class="input-row">
        <input type="text" id="arenaTextInput" class="text-input" placeholder="${c.placeholder || '輸入答案'}" />
      </div>
    `;
  } else if (c.type === 'typo_spotter') {
    const chars = Array.from(c.sentence);
    interactiveHtml = `
      <div class="typo-sentence-board" id="typoBoard">
        ${chars
          .map((ch, idx) => {
            const punct = isPunctuation(ch);
            return `<button class="char-tile ${punct ? 'punct' : ''}" data-idx="${idx}" ${punct ? 'disabled' : ''}>${ch}</button>`;
          })
          .join('')}
      </div>
      <div id="fixPanel" class="fix-panel hidden">
        <div class="fix-panel-title" id="fixPanelTitle"></div>
        <div class="fix-options" id="fixOptions">
          ${c.fixOptions
            .map((opt) => `<button class="fix-btn" data-fix="${opt}">${opt}</button>`)
            .join('')}
        </div>
      </div>
    `;
  } else if (c.type === 'idiom_builder') {
    interactiveHtml = `
      <div class="idiom-hint-box">💡 提示：${c.hint}</div>
      <div class="idiom-slots" id="idiomSlots">
        ${[0, 1, 2, 3].map((i) => `<div class="idiom-slot" id="idiom-slot-${i}">?</div>`).join('')}
      </div>
      <div class="idiom-tiles" id="idiomTiles">
        ${c.tiles
          .map((ch, i) => `<button class="idiom-tile" data-tidx="${i}" data-char="${ch}">${ch}</button>`)
          .join('')}
      </div>
      <div style="text-align:center;margin-bottom:14px;">
        <button class="btn-secondary" id="resetIdiomBtn">🔄 重新拼字</button>
      </div>
    `;
  } else if (c.type === 'sort_bins') {
    interactiveHtml = `
      <div class="sort-items" id="sortItems">
        ${c.items
          .map(
            (it) => `
          <button class="sort-chip" data-item="${it.id}">
            <span>${it.emoji}</span>
            <span>${it.label}</span>
          </button>
        `
          )
          .join('')}
      </div>
      <div class="bins-grid">
        ${c.bins
          .map(
            (b) => `
          <div class="bin-box" data-bin="${b.id}">
            <div class="bin-title">${b.title}</div>
            <div class="bin-contents" id="bin-content-${b.id}"></div>
          </div>
        `
          )
          .join('')}
      </div>
      <div style="text-align:center;margin-bottom:14px;">
        <button class="btn-secondary" id="resetSortBtn">🔄 重新分類</button>
      </div>
    `;
  } else if (c.type === 'sentence_order') {
    interactiveHtml = `
      <div class="order-preview-box" id="orderPreview">
        <span class="order-placeholder">👇 撳下面嘅詞卡／句子卡，按正確順序排喺呢度（撳已選卡片可移除）</span>
      </div>
      <div class="order-pool" id="orderPool">
        ${c.scrambled
          .map((txt, i) => `<button class="order-card" data-pidx="${i}">${txt}</button>`)
          .join('')}
      </div>
      <div style="text-align:center;margin-bottom:14px;">
        <button class="btn-secondary" id="resetOrderBtn">🔄 重新排列</button>
      </div>
    `;
  }

  const unitWord = state.playMode === 'daily' ? '題' : '關';
  const nextLabel =
    state.playIdx + 1 < total
      ? state.playMode === 'daily'
        ? '下一題 →'
        : '下一關 →'
      : state.playMode === 'daily'
      ? '完成今日打卡 🏆'
      : '查看過關獎勵 🏆';

  el.arenaCard.innerHTML = `
    <div class="arena-top">
      <button class="back-btn" id="backMapBtn">← 返回地圖</button>
      <span class="tag-pill">${tagText}</span>
      <div style="font-weight:900;color:#475569;">${stageLabel}・第 ${state.playIdx + 1} / ${total} ${unitWord}</div>
    </div>
    <div class="progress-track">
      <div class="progress-fill" style="width:${pct}%"></div>
    </div>

    ${buildPassageHtml(c.passageId)}

    <div class="prompt-row">
      <div class="prompt-text">${c.prompt}</div>
      <button class="tts-btn" id="ttsPromptBtn">🔊 讀題</button>
    </div>

    ${interactiveHtml}

    <div class="action-row">
      <button class="btn-primary" id="arenaSubmitBtn">檢查答案 ✨</button>
      <button class="btn-primary hidden" id="arenaNextBtn">${nextLabel}</button>
    </div>

    <div id="arenaFeedbackBox" class="feedback-box hidden"></div>
  `;

  document.getElementById('backMapBtn').addEventListener('click', () => switchView('map'));
  document.getElementById('ttsPromptBtn').addEventListener('click', () => speakCantonese(c.prompt));
  const readPassageBtn = document.getElementById('arenaReadPassageBtn');
  if (readPassageBtn && c.passageId && PASSAGES[c.passageId]) {
    const p = PASSAGES[c.passageId];
    readPassageBtn.addEventListener('click', () => speakCantonese(p.title + '。' + p.paragraphs.join(' ')));
  }

  document.getElementById('arenaSubmitBtn').addEventListener('click', () => handleArenaSubmit(c));
  document.getElementById('arenaNextBtn').addEventListener('click', () => {
    state.playIdx += 1;
    renderChallenge();
  });

  bindChallengeEvents(c);
}

function bindChallengeEvents(c) {
  if (c.type === 'choice') {
    document.querySelectorAll('#arenaCard .opt-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const tts = e.target.closest('.opt-tts-btn');
        if (tts) {
          e.stopPropagation();
          speakCantonese(tts.dataset.say);
          return;
        }
        if (state.playAnswered) return;
        playSfx('click');
        state.selectedChoice = btn.dataset.val;
        document.querySelectorAll('#arenaCard .opt-btn').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });
  } else if (c.type === 'text') {
    const inp = document.getElementById('arenaTextInput');
    if (inp) {
      inp.focus();
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !state.playAnswered) handleArenaSubmit(c);
      });
    }
  } else if (c.type === 'typo_spotter') {
    const chars = Array.from(c.sentence);
    const fixPanel = document.getElementById('fixPanel');
    const fixPanelTitle = document.getElementById('fixPanelTitle');

    document.querySelectorAll('#typoBoard .char-tile:not(.punct)').forEach((tile) => {
      tile.addEventListener('click', () => {
        if (state.playAnswered) return;
        playSfx('pop');
        const idx = Number(tile.dataset.idx);
        state.typoPickedIndex = idx;
        document.querySelectorAll('#typoBoard .char-tile').forEach((t) => t.classList.remove('picked'));
        tile.classList.add('picked');
        fixPanel.classList.remove('hidden');
        fixPanelTitle.textContent = `你揀咗「${chars[idx]}」— 請揀出正確嘅正字替換佢：`;
      });
    });

    document.querySelectorAll('#fixOptions .fix-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.playAnswered) return;
        playSfx('click');
        state.typoFixChoice = btn.dataset.fix;
        document.querySelectorAll('#fixOptions .fix-btn').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });
  } else if (c.type === 'idiom_builder') {
    const renderSlots = () => {
      for (let i = 0; i < 4; i++) {
        const slot = document.getElementById(`idiom-slot-${i}`);
        if (state.idiomPicked[i]) {
          slot.textContent = state.idiomPicked[i].char;
          slot.classList.add('filled');
        } else {
          slot.textContent = '?';
          slot.classList.remove('filled');
        }
      }
      document.querySelectorAll('#idiomTiles .idiom-tile').forEach((tile) => {
        const tidx = Number(tile.dataset.tidx);
        const isUsed = state.idiomPicked.some((p) => p.tileIdx === tidx);
        tile.classList.toggle('used', isUsed);
        tile.disabled = isUsed;
      });
    };

    document.querySelectorAll('#idiomTiles .idiom-tile').forEach((tile) => {
      tile.addEventListener('click', () => {
        if (state.playAnswered || state.idiomPicked.length >= 4) return;
        playSfx('pop');
        state.idiomPicked.push({ tileIdx: Number(tile.dataset.tidx), char: tile.dataset.char });
        renderSlots();
      });
    });

    document.getElementById('resetIdiomBtn').addEventListener('click', () => {
      if (state.playAnswered) return;
      playSfx('click');
      state.idiomPicked = [];
      renderSlots();
    });
  } else if (c.type === 'sort_bins') {
    const renderBins = () => {
      c.bins.forEach((b) => {
        const box = document.getElementById(`bin-content-${b.id}`);
        const placed = c.items.filter((it) => state.sortPlacements[it.id] === b.id);
        box.innerHTML = placed.map((it) => `<span class="bin-pill">${it.emoji} ${it.label}</span>`).join('');
      });
      document.querySelectorAll('#sortItems .sort-chip').forEach((ch) => {
        const id = ch.dataset.item;
        ch.classList.toggle('active', state.sortSelectedItem === id);
        ch.classList.toggle('placed', Boolean(state.sortPlacements[id]));
      });
    };

    document.querySelectorAll('#sortItems .sort-chip').forEach((ch) => {
      ch.addEventListener('click', () => {
        if (state.playAnswered) return;
        playSfx('click');
        state.sortSelectedItem = ch.dataset.item;
        renderBins();
      });
    });

    document.querySelectorAll('#arenaCard .bin-box').forEach((bin) => {
      bin.addEventListener('click', () => {
        if (state.playAnswered || !state.sortSelectedItem) return;
        state.sortPlacements[state.sortSelectedItem] = bin.dataset.bin;
        state.sortSelectedItem = null;
        playSfx('splash');
        renderBins();
      });
    });

    document.getElementById('resetSortBtn').addEventListener('click', () => {
      if (state.playAnswered) return;
      playSfx('click');
      state.sortPlacements = {};
      state.sortSelectedItem = null;
      renderBins();
    });
  } else if (c.type === 'sentence_order') {
    const renderOrder = () => {
      const preview = document.getElementById('orderPreview');
      if (state.orderPicked.length === 0) {
        preview.innerHTML =
          '<span class="order-placeholder">👇 撳下面嘅詞卡／句子卡，按正確順序排喺呢度（撳已選卡片可移除）</span>';
      } else {
        preview.innerHTML = state.orderPicked
          .map((item, idx) => `<button class="order-picked-pill" data-pos="${idx}">${item.text}</button>`)
          .join('');
        preview.querySelectorAll('.order-picked-pill').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (state.playAnswered) return;
            playSfx('click');
            const pos = Number(btn.dataset.pos);
            state.orderPicked.splice(pos, 1);
            renderOrder();
          });
        });
      }

      document.querySelectorAll('#orderPool .order-card').forEach((card) => {
        const pidx = Number(card.dataset.pidx);
        const isUsed = state.orderPicked.some((p) => p.poolIdx === pidx);
        card.classList.toggle('used', isUsed);
        card.disabled = isUsed;
      });
    };

    document.querySelectorAll('#orderPool .order-card').forEach((card) => {
      card.addEventListener('click', () => {
        if (state.playAnswered) return;
        playSfx('pop');
        const pidx = Number(card.dataset.pidx);
        state.orderPicked.push({ poolIdx: pidx, text: c.scrambled[pidx] });
        renderOrder();
      });
    });

    document.getElementById('resetOrderBtn').addEventListener('click', () => {
      if (state.playAnswered) return;
      playSfx('click');
      state.orderPicked = [];
      renderOrder();
    });
  }
}

function handleArenaSubmit(c) {
  if (state.playAnswered) return;
  let isCorrect = false;
  let answerHint = '';

  if (c.type === 'choice') {
    if (!state.selectedChoice) return alert('請先揀一個答案呀！');
    isCorrect = state.selectedChoice === c.answer;
    answerHint = c.answer;
    document.querySelectorAll('#arenaCard .opt-btn').forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.val === c.answer) btn.classList.add('correct');
      else if (btn.dataset.val === state.selectedChoice && !isCorrect) btn.classList.add('wrong');
    });
  } else if (c.type === 'text') {
    const inp = document.getElementById('arenaTextInput');
    const val = inp.value.trim();
    if (!val) return alert('請輸入答案！');
    isCorrect = c.answers.includes(val);
    answerHint = c.answers[0];
    inp.disabled = true;
  } else if (c.type === 'typo_spotter') {
    if (state.typoPickedIndex === null) return alert('請先喺句子入面撳出錯別字！');
    if (!state.typoFixChoice) return alert('請揀出正確嘅正字！');
    isCorrect = state.typoPickedIndex === c.wrongIndex && state.typoFixChoice === c.correctFix;
    answerHint = `錯字係「${c.wrongChar}」，應改為「${c.correctFix}」`;
    document.querySelectorAll('#typoBoard .char-tile').forEach((t) => {
      const idx = Number(t.dataset.idx);
      t.disabled = true;
      if (idx === c.wrongIndex) t.classList.add('correct-spot');
      else if (idx === state.typoPickedIndex && idx !== c.wrongIndex) t.classList.add('wrong-spot');
    });
    document.querySelectorAll('#fixOptions .fix-btn').forEach((b) => {
      b.disabled = true;
      if (b.dataset.fix === c.correctFix) b.classList.add('correct');
      else if (b.dataset.fix === state.typoFixChoice && !isCorrect) b.classList.add('wrong');
    });
  } else if (c.type === 'idiom_builder') {
    if (state.idiomPicked.length < 4) return alert('仲未拼完 4 個字呀！');
    const built = state.idiomPicked.map((p) => p.char).join('');
    isCorrect = built === c.targetIdiom;
    answerHint = c.targetIdiom;
  } else if (c.type === 'sort_bins') {
    if (Object.keys(state.sortPlacements).length < c.items.length) {
      return alert(`請將全部 ${c.items.length} 個項目分類放入箱內先！`);
    }
    isCorrect = c.items.every((it) => state.sortPlacements[it.id] === it.bin);
    answerHint = '睇下下面解析對照正確分類';
  } else if (c.type === 'sentence_order') {
    if (state.orderPicked.length < c.targetOrder.length) {
      return alert('仲未排完所有詞卡／句子卡呀！');
    }
    isCorrect = c.targetOrder.every((txt, i) => state.orderPicked[i].text === txt);
    answerHint = c.targetOrder.join('');
  }

  state.playAnswered = true;
  if (state.playMode === 'daily') {
    state.dailySessionResults.push({ id: c.id, strand: c.strand, correct: isCorrect });
    if (!state.seenIds.includes(c.id)) {
      state.seenIds.push(c.id);
    }
    if (state.seenIds.length >= QUESTIONS.length) {
      state.seenIds = [];
    }
  }

  if (isCorrect) {
    state.sessionCorrect += 1;
    state.stars += 1;
    state.streak += 1;
    if (!state.activeStage) {
      state.wrongIds = state.wrongIds.filter((id) => id !== c.id);
    }
    playSfx('correct');
  } else {
    state.streak = 0;
    if (!state.wrongIds.includes(c.id)) state.wrongIds.push(c.id);
    playSfx('wrong');
  }
  saveState();

  const fb = document.getElementById('arenaFeedbackBox');
  fb.classList.remove('hidden', 'ok', 'no');
  fb.classList.add(isCorrect ? 'ok' : 'no');
  const explanationHtml = c.explanation
    ? `<div>${c.explanation}</div>`
    : `<ol class="steps-list">${(c.steps || []).map((s) => `<li>${s}</li>`).join('')}</ol>`;

  fb.innerHTML = `
    <div class="feedback-title" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
      <span>${isCorrect ? '🎉 好犀利！答啱過關，加 1 粒星！' : `💡 差少少呀！正確答案：${answerHint}`}</span>
      <button class="tts-btn" id="arenaTtsAnswerBtn" title="廣東話讀答案">🔊 讀答案</button>
    </div>
    ${explanationHtml}
  `;

  document.getElementById('arenaTtsAnswerBtn').addEventListener('click', () => {
    const expText = c.explanation || (c.steps || []).join('。');
    speakCantonese(`正確答案係：${answerHint}。${expText}`);
  });

  document.getElementById('arenaSubmitBtn').classList.add('hidden');
  document.getElementById('arenaNextBtn').classList.remove('hidden');
}

function renderStageComplete() {
  const total = state.playList.length;
  const ok = state.sessionCorrect;

  if (state.playMode === 'daily') {
    const today = getTodayKey();
    const isNewCheckIn = !state.dailyDates.includes(today);
    if (isNewCheckIn) {
      state.dailyDates.push(today);
      saveState();
    }
    const pct = total > 0 ? Math.round((ok / total) * 100) : 0;
    const starsEarned = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0;
    const breakdownHtml = Object.values(STRAND_META)
      .map((meta) => {
        const items = state.dailySessionResults.filter((r) => r.strand === meta.id);
        if (items.length === 0) return '';
        const strandOk = items.filter((r) => r.correct).length;
        return `
          <div class="breakdown-item">
            <div style="font-weight:800;color:${meta.color}">${meta.icon} ${meta.label}</div>
            <div style="font-size:1.1rem;font-weight:700;margin-top:4px">${strandOk} / ${items.length} 題答對</div>
          </div>
        `;
      })
      .join('');

    playSfx('win');
    el.arenaCard.innerHTML = `
      <div class="summary-card">
        <div style="font-size:3.5rem;">🎉</div>
        <h2 style="margin:8px 0;">📅 每日 30 題挑戰完成！</h2>
        <div class="daily-checkin-banner">
          ✅ ${isNewCheckIn ? '今日成功打卡！' : '今日已打卡完成！'}（${today}）<br />
          🔥 累積打卡 ${state.dailyDates.length} 天・本輪題庫進度 ${state.seenIds.length} / ${QUESTIONS.length} 題
        </div>
        <div style="font-size:2rem;letter-spacing:4px;margin:6px 0;">${'⭐'.repeat(starsEarned)}${'☆'.repeat(3 - starsEarned)}</div>
        <div class="summary-score">${ok} / ${total}</div>
        <p style="color:#475569;font-weight:700;margin-bottom:14px;">
          ${pct >= 85 ? '太犀利喇！每天堅持 30 題，中文能力突飛猛進！🏆' : '做得好好！已經完成今日 30 題打卡，可以去錯題本重溫答錯嘅題目！🌟'}
        </p>
        <div class="strand-breakdown">${breakdownHtml}</div>
        <div class="action-row">
          <button class="btn-primary" id="dailyDoneMapBtn">🗺️ 返回探險地圖</button>
          <button class="btn-secondary" id="dailyAgainBtn">🔄 再做多 30 題</button>
          ${state.wrongIds.length > 0 ? `<button class="btn-secondary" id="dailyGoWrongBtn">📕 錯題重溫 (${state.wrongIds.length})</button>` : ''}
        </div>
      </div>
    `;

    document.getElementById('dailyDoneMapBtn').addEventListener('click', () => switchView('map'));
    document.getElementById('dailyAgainBtn').addEventListener('click', () => startDailyChallenge());
    const goWrongBtn = document.getElementById('dailyGoWrongBtn');
    if (goWrongBtn) {
      goWrongBtn.addEventListener('click', () => switchView('wrong'));
    }
    return;
  }

  let newBadgeMsg = '';

  if (state.activeStage) {
    const prev = state.stageScores[state.activeStage.id] || 0;
    if (ok > prev) state.stageScores[state.activeStage.id] = ok;
    if (ok >= 5 && !state.badges.includes(state.activeStage.id)) {
      state.badges.push(state.activeStage.id);
      newBadgeMsg = `<div style="margin:14px 0;padding:12px;border-radius:14px;background:#fef3c7;color:#92400e;font-weight:900;">
        🏅 恭喜解鎖新徽章：「${state.activeStage.badgeName}」！
      </div>`;
    }
    saveState();
  }

  playSfx('win');
  const starsEarned = ok >= total ? 3 : ok >= 5 ? 2 : ok >= 3 ? 1 : 0;

  el.arenaCard.innerHTML = `
    <div class="summary-card">
      <div style="font-size:3.4rem;">${ok >= 5 ? '🏆' : '🌟'}</div>
      <h2 style="margin:8px 0;">${state.activeStage ? `「${state.activeStage.title}」挑戰完成！` : '錯題重溫完成！'}</h2>
      <div style="font-size:2rem;letter-spacing:4px;margin:6px 0;">${'⭐'.repeat(starsEarned)}${'☆'.repeat(3 - starsEarned)}</div>
      <div class="summary-score">${ok} / ${total}</div>
      ${newBadgeMsg}
      <p style="color:#475569;font-weight:700;margin-bottom:18px;">
        ${ok >= 5 ? '表現超卓！你已經係小三中文小高手！' : '做得唔錯！重溫錯題再挑戰一次就一定可以拎齊 3 粒星同徽章！'}
      </p>
      <div class="action-row">
        <button class="btn-primary" id="doneMapBtn">🗺️ 返回探險地圖</button>
        ${state.activeStage ? `<button class="btn-secondary" id="replayStageBtn">🔄 再玩一次</button>` : ''}
        <button class="btn-secondary" id="doneBadgesBtn">🏅 睇我的徽章牆</button>
      </div>
    </div>
  `;

  document.getElementById('doneMapBtn').addEventListener('click', () => switchView('map'));
  document.getElementById('doneBadgesBtn').addEventListener('click', () => switchView('badges'));
  const replayBtn = document.getElementById('replayStageBtn');
  if (replayBtn && state.activeStage) {
    replayBtn.addEventListener('click', () => startStage(state.activeStage.id));
  }
}

// ================= 3. 經典 180 題庫與 A4 列印 =================
function buildBankList() {
  if (state.bankMode === 'comprehensive') {
    state.bankList = QUESTIONS.filter((q) => q.inComprehensive);
  } else {
    state.bankList = QUESTIONS.filter((q) => q.strand === state.selectedStrand);
  }
  state.bankIdx = 0;
  state.bankAnswered = false;
  state.bankSelectedChoice = null;
  state.bankSessionResults = [];
}

function switchBankMode(mode) {
  state.bankMode = mode;
  document.querySelectorAll('.sub-tab-btn[data-bank-mode]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.bankMode === mode);
  });

  if (mode === 'topic') {
    el.topicPanel.classList.remove('hidden');
    renderTopicPanel();
  } else {
    el.topicPanel.classList.add('hidden');
  }

  buildBankList();
  renderBankQuestion();
}

function renderTopicPanel() {
  el.strandTabs.innerHTML = Object.values(STRAND_META)
    .map(
      (s) => `
      <button class="strand-btn ${s.id === state.selectedStrand ? 'active' : ''}" data-strand="${s.id}">
        ${s.icon} ${s.label} (${QUESTIONS.filter((q) => q.strand === s.id).length} 題)
      </button>
    `
    )
    .join('');

  el.strandTabs.querySelectorAll('.strand-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      playSfx('click');
      state.selectedStrand = btn.dataset.strand;
      renderTopicPanel();
      buildBankList();
      renderBankQuestion();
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

function formatAnswerText(q) {
  if (q.type === 'text') return q.answers[0];
  return String(q.answer);
}

function renderBankQuestion() {
  if (state.bankIdx >= state.bankList.length) {
    renderBankSummary();
    return;
  }

  const q = state.bankList[state.bankIdx];
  const meta = STRAND_META[q.strand];
  const total = state.bankList.length;
  const pct = Math.round(((state.bankIdx + (state.bankAnswered ? 1 : 0)) / total) * 100);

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
          <button class="tts-btn" id="bankReadPassageBtn" title="朗讀文章">🔊 朗讀文章</button>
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
      <div class="options-grid" id="bankOptionsGrid">
        ${q.options
          .map(
            (opt, idx) => `
          <button class="option-btn" data-val="${opt}">
            <span class="opt-letter">${letters[idx]}</span>
            <span style="flex:1;">${opt}</span>
            <span class="tts-btn opt-tts-btn" data-say="${opt}" title="廣東話讀出選項" style="margin-left:auto;padding:4px 10px;font-size:0.84rem;">🔊 讀答案</span>
          </button>
        `
          )
          .join('')}
      </div>
    `;
  } else if (q.type === 'text') {
    inputHtml = `
      <div class="input-row">
        <input type="text" id="bankTextInput" class="text-input" placeholder="${q.placeholder || '輸入答案'}" />
      </div>
    `;
  }

  el.questionArea.innerHTML = `
    <div class="q-top-bar">
      <div class="topic-badges">
        <span class="strand-badge" style="background:${meta.bg};color:${meta.color}">${meta.icon} ${q.strandLabel}</span>
        <span class="unit-badge">${q.topic}</span>
      </div>
      <div class="q-counter">第 ${state.bankIdx + 1} / ${total} 題</div>
    </div>
    <div class="progress-track">
      <div class="progress-fill" style="width:${pct}%"></div>
    </div>

    ${passageHtml}

    <div class="q-header-row">
      <div class="q-prompt">${q.prompt}</div>
      <button class="tts-btn" id="bankTtsBtn" title="廣東話讀題">🔊 讀題</button>
    </div>

    ${inputHtml}

    <div class="action-row" style="justify-content:flex-start;">
      <button class="btn-primary" id="bankSubmitBtn">提交答案 ✓</button>
      <button class="btn-secondary hidden" id="bankNextBtn">
        ${state.bankIdx + 1 < total ? '下一題 →' : '查看成績單 🏆'}
      </button>
    </div>

    <div id="bankFeedbackBox" class="feedback-box hidden"></div>
  `;

  document.getElementById('bankTtsBtn').addEventListener('click', () => speakCantonese(q.prompt));
  const readPassageBtn = document.getElementById('bankReadPassageBtn');
  if (readPassageBtn && q.passageId) {
    const p = PASSAGES[q.passageId];
    readPassageBtn.addEventListener('click', () => speakCantonese(p.title + '。' + p.paragraphs.join(' ')));
  }

  if (q.type === 'choice') {
    document.querySelectorAll('#bankOptionsGrid .option-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const tts = e.target.closest('.opt-tts-btn');
        if (tts) {
          e.stopPropagation();
          speakCantonese(tts.dataset.say);
          return;
        }
        if (state.bankAnswered) return;
        playSfx('click');
        state.bankSelectedChoice = btn.dataset.val;
        document.querySelectorAll('#bankOptionsGrid .option-btn').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });
  } else {
    const inp = document.getElementById('bankTextInput');
    if (inp) {
      inp.focus();
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !state.bankAnswered) handleBankSubmit();
      });
    }
  }

  document.getElementById('bankSubmitBtn').addEventListener('click', handleBankSubmit);
  document.getElementById('bankNextBtn').addEventListener('click', () => {
    state.bankIdx += 1;
    state.bankAnswered = false;
    state.bankSelectedChoice = null;
    renderBankQuestion();
  });
}

function handleBankSubmit() {
  if (state.bankAnswered) return;
  const q = state.bankList[state.bankIdx];
  let isCorrect = false;

  if (q.type === 'choice') {
    if (!state.bankSelectedChoice) return alert('請先揀一個答案呀！');
    isCorrect = state.bankSelectedChoice === q.answer;
    document.querySelectorAll('#bankOptionsGrid .option-btn').forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.val === q.answer) btn.classList.add('correct');
      else if (btn.dataset.val === state.bankSelectedChoice && !isCorrect) btn.classList.add('wrong');
    });
  } else if (q.type === 'text') {
    const inp = document.getElementById('bankTextInput');
    const val = inp.value.trim();
    if (!val) return alert('請輸入答案！');
    isCorrect = q.answers.includes(val);
    inp.disabled = true;
  }

  state.bankAnswered = true;
  state.bankSessionResults.push({ id: q.id, strand: q.strand, correct: isCorrect });

  if (isCorrect) {
    state.stars += 1;
    state.streak += 1;
    playSfx('correct');
  } else {
    state.streak = 0;
    if (!state.wrongIds.includes(q.id)) state.wrongIds.push(q.id);
    playSfx('wrong');
  }
  saveState();

  const fb = document.getElementById('bankFeedbackBox');
  fb.classList.remove('hidden', 'ok', 'no');
  fb.classList.add(isCorrect ? 'ok' : 'no');
  const praise =
    state.streak >= 3
      ? `🌟 好犀利！連對 ${state.streak} 題，加 1 粒星！`
      : '🎉 答啱喇！做得好好，加 1 粒星！';

  fb.innerHTML = `
    <div class="feedback-title" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
      <span>${isCorrect ? praise : `💡 差少少呀！正確答案係：${formatAnswerText(q)}`}</span>
      <button class="tts-btn" id="bankTtsAnswerBtn" title="廣東話讀答案">🔊 讀答案</button>
    </div>
    <div><strong>語文解析：</strong></div>
    <ol class="steps-list">
      ${q.steps.map((s) => `<li>${s}</li>`).join('')}
    </ol>
  `;

  document.getElementById('bankTtsAnswerBtn').addEventListener('click', () => {
    speakCantonese(`正確答案係：${formatAnswerText(q)}。${q.steps.join('。')}`);
  });

  document.getElementById('bankSubmitBtn').classList.add('hidden');
  document.getElementById('bankNextBtn').classList.remove('hidden');
}

function renderBankSummary() {
  const total = state.bankSessionResults.length;
  const correctCount = state.bankSessionResults.filter((r) => r.correct).length;
  const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  let msg = '繼續努力，多讀多寫同溫習錯題一定會越做越好！💪';
  if (pct >= 90) msg = '太出色喇！小三中文難唔到你！🏆';
  else if (pct >= 75) msg = '表現好好！睇返答錯嘅題目就更完美！🌟';

  const breakdownHtml = Object.values(STRAND_META)
    .map((meta) => {
      const items = state.bankSessionResults.filter((r) => r.strand === meta.id);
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

  playSfx('win');
  el.questionArea.innerHTML = `
    <div class="summary-card">
      <div style="font-size:3rem">${pct >= 80 ? '🏆' : '🌟'}</div>
      <h2>題庫練習完成！</h2>
      <div class="summary-score">${correctCount} / ${total}</div>
      <p style="font-weight:700;color:#475569;margin-bottom:14px">${msg}</p>
      <div class="strand-breakdown">${breakdownHtml}</div>
      <div class="action-row">
        <button class="btn-primary" id="bankRetryBtn">🔄 再做一次</button>
        ${state.wrongIds.length > 0 ? `<button class="btn-secondary" id="bankGoWrongBtn">📕 去錯題重溫 (${state.wrongIds.length})</button>` : ''}
      </div>
    </div>
  `;

  document.getElementById('bankRetryBtn').addEventListener('click', () => {
    buildBankList();
    renderBankQuestion();
  });
  const goWrongBtn = document.getElementById('bankGoWrongBtn');
  if (goWrongBtn) {
    goWrongBtn.addEventListener('click', () => switchView('wrong'));
  }
}

// ================= 4. 田字格練字板（題庫側欄） =================
let resizeTianzigeCanvas = () => {};

function initTianzigePad() {
  const canvas = el.tianzigeCanvas;
  const ctx = canvas.getContext('2d');
  let drawing = false;
  let penColor = '#0f172a';
  let isEraser = false;

  resizeTianzigeCanvas = () => {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  };

  window.addEventListener('resize', resizeTianzigeCanvas);

  const getPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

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

// ================= 5. 自由練字與成語室 =================
let resizeStudioTraceCanvas = () => {};
let clearStudioTraceCanvas = () => {};

function updateTraceBackground() {
  const item = TRICKY_CHARS[state.traceCharIdx];
  const ghostSvgText = state.traceGhostVisible
    ? `<text x="100" y="148" text-anchor="middle" font-size="136" font-weight="700" font-family="PingFang HK, Microsoft JhengHei, Noto Sans TC, serif" fill="rgba(220,38,38,0.16)">${item.char}</text>`
    : '';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
    <rect x="2" y="2" width="196" height="196" fill="#fffef9" stroke="#dc2626" stroke-width="2.5"/>
    <line x1="100" y1="0" x2="100" y2="200" stroke="#f87171" stroke-width="1.6" stroke-dasharray="5,5"/>
    <line x1="0" y1="100" x2="200" y2="100" stroke="#f87171" stroke-width="1.6" stroke-dasharray="5,5"/>
    <line x1="0" y1="0" x2="200" y2="200" stroke="#fecaca" stroke-width="1.2" stroke-dasharray="4,6"/>
    <line x1="200" y1="0" x2="0" y2="200" stroke="#fecaca" stroke-width="1.2" stroke-dasharray="4,6"/>
    ${ghostSvgText}
  </svg>`;
  el.studioTraceCanvas.style.backgroundImage = `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}")`;
  el.studioTraceCanvas.style.backgroundSize = '100% 100%';

  el.charInfoBar.innerHTML = `
    <strong>目前臨摹字：「${item.char}」</strong>（${item.radical}）｜ 常用詞：${item.words} ｜ 💡 ${item.tip}
  `;
}

function initStudio() {
  // 1) Tricky character picker
  el.charPicker.innerHTML = TRICKY_CHARS.map(
    (item, idx) => `
      <button class="char-pick-btn ${idx === 0 ? 'active' : ''}" data-cidx="${idx}">${item.char}</button>
    `
  ).join('');

  el.charPicker.querySelectorAll('.char-pick-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      playSfx('pop');
      state.traceCharIdx = Number(btn.dataset.cidx);
      el.charPicker.querySelectorAll('.char-pick-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      clearStudioTraceCanvas();
      updateTraceBackground();
    });
  });

  // 2) Studio Trace Canvas
  const canvas = el.studioTraceCanvas;
  const ctx = canvas.getContext('2d');
  let drawing = false;
  let penColor = '#0f172a';

  resizeStudioTraceCanvas = () => {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  };

  clearStudioTraceCanvas = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  window.addEventListener('resize', resizeStudioTraceCanvas);

  const getPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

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
    ctx.strokeStyle = penColor;
    ctx.lineWidth = 7;
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  });

  const stop = () => {
    drawing = false;
    ctx.closePath();
  };
  canvas.addEventListener('pointerup', stop);
  canvas.addEventListener('pointercancel', stop);

  document.querySelectorAll('.swatch[data-trace-color]').forEach((sw) => {
    sw.addEventListener('click', () => {
      playSfx('click');
      penColor = sw.dataset.traceColor;
      document.querySelectorAll('.swatch[data-trace-color]').forEach((s) => s.classList.remove('active'));
      sw.classList.add('active');
    });
  });

  document.getElementById('ghostToggleBtn').addEventListener('click', (e) => {
    playSfx('click');
    state.traceGhostVisible = !state.traceGhostVisible;
    e.currentTarget.textContent = state.traceGhostVisible ? '👻 描紅底字：開' : '👻 描紅底字：關';
    updateTraceBackground();
  });

  document.getElementById('speakCharBtn').addEventListener('click', () => {
    const item = TRICKY_CHARS[state.traceCharIdx];
    speakCantonese(`${item.char}，${item.words}。${item.tip}`);
  });

  document.getElementById('clearTraceCanvasBtn').addEventListener('click', () => {
    playSfx('click');
    clearStudioTraceCanvas();
  });

  // 3) Idiom Audio Cards
  el.idiomCardsGrid.innerHTML = IDIOM_CARDS.map(
    (card, idx) => `
      <button class="idiom-card" data-idiom-idx="${idx}">
        <div class="idiom-card-top">
          <span class="idiom-card-title">${card.emoji} ${card.idiom}</span>
          <span class="tag-pill">🔊 發聲</span>
        </div>
        <div class="idiom-card-meaning">${card.meaning}</div>
        <div class="idiom-card-example">例句：${card.example}</div>
      </button>
    `
  ).join('');

  el.idiomCardsGrid.querySelectorAll('.idiom-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = IDIOM_CARDS[Number(btn.dataset.idiomIdx)];
      playSfx('pop');
      speakCantonese(`${card.idiom}。意思係：${card.meaning} 例句：${card.example}`);
    });
  });
}

// ================= 6. A4 列印試卷（完整保留） =================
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
document.querySelectorAll('.nav-btn[data-view]').forEach((btn) => {
  btn.addEventListener('click', () => {
    playSfx('click');
    switchView(btn.dataset.view);
  });
});

document.querySelectorAll('.sub-tab-btn[data-bank-mode]').forEach((btn) => {
  btn.addEventListener('click', () => {
    playSfx('click');
    switchBankMode(btn.dataset.bankMode);
  });
});

el.sfxToggleBtn.addEventListener('click', () => {
  const next = !isSfxEnabled();
  setSfxEnabled(next);
  el.sfxToggleBtn.textContent = next ? '🔊 音效：開' : '🔇 音效：關';
  if (next) playSfx('pop');
});

document.getElementById('openPrintModalBtn').addEventListener('click', () => {
  playSfx('click');
  el.printModal.classList.remove('hidden');
});
document.getElementById('closePrintModalBtn').addEventListener('click', () => {
  el.printModal.classList.add('hidden');
});
document.getElementById('printStudentBtn').addEventListener('click', () => generatePrintSheet(false));
document.getElementById('printTeacherBtn').addEventListener('click', () => generatePrintSheet(true));

renderHUD();
renderMap();
initTianzigePad();
initStudio();
