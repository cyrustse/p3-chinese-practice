// 小三中文樂園：5 大中文探險島 × 6 關 = 30 個互動挑戰 + 臨摹難字庫 + 成語發聲卡

export const STAGES = [
  {
    id: 'stage1',
    num: 1,
    title: '捉錯別字偵探社',
    subtitle: '火眼金睛捉錯字・部首量詞大配對',
    icon: '🔍',
    badgeName: '錯別字神探徽章',
    color: '#0f766e',
    bg: 'linear-gradient(135deg, #ccfbf1 0%, #e0f2fe 100%)'
  },
  {
    id: 'stage2',
    num: 2,
    title: '成語與字詞閣',
    subtitle: '拼組經典成語・近反義詞與多音字',
    icon: '🏮',
    badgeName: '成語小才子徽章',
    color: '#dc2626',
    bg: 'linear-gradient(135deg, #fee2e2 0%, #ffedd5 100%)'
  },
  {
    id: 'stage3',
    num: 3,
    title: '標點與修辭坊',
    subtitle: '比喻擬人分類・關聯詞與標點管家',
    icon: '✍️',
    badgeName: '修辭小作家徽章',
    color: '#2563eb',
    bg: 'linear-gradient(135deg, #dbeafe 0%, #ede9fe 100%)'
  },
  {
    id: 'stage4',
    num: 4,
    title: '句子與段落工廠',
    subtitle: '詞卡重組造句・排句成段與書面語',
    icon: '🧩',
    badgeName: '造句小工匠徽章',
    color: '#7c3aed',
    bg: 'linear-gradient(135deg, #f3e8ff 0%, #fce7f3 100%)'
  },
  {
    id: 'stage5',
    num: 5,
    title: '故事閱讀島',
    subtitle: '有聲故事朗讀・閱讀理解與是非判斷',
    icon: '📖',
    badgeName: '閱讀小博士徽章',
    color: '#d97706',
    bg: 'linear-gradient(135deg, #fef3c7 0%, #dcfce7 100%)'
  }
];

function svgWaterRadical() {
  return `<svg class="chi-svg" viewBox="0 0 260 110" aria-label="三點水部首示意圖">
    <rect x="6" y="6" width="248" height="98" rx="18" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2.5"/>
    <text x="54" y="68" font-size="44" font-weight="900" fill="#0284c7" text-anchor="middle">氵</text>
    <path d="M98 55 L130 55" stroke="#0284c7" stroke-width="3.5" stroke-linecap="round"/>
    <polygon points="130,48 142,55 130,62" fill="#0284c7"/>
    <text x="195" y="46" font-size="22" font-weight="800" fill="#0369a1" text-anchor="middle">💧 與水有關</text>
    <text x="195" y="76" font-size="14" font-weight="700" fill="#0c4a6e" text-anchor="middle">水滴、河流、清洗</text>
  </svg>`;
}

function svgPaintingFrame() {
  return `<svg class="chi-svg" viewBox="0 0 260 115" aria-label="風景畫示意圖">
    <rect x="55" y="10" width="150" height="95" rx="10" fill="#92400e" stroke="#78350f" stroke-width="4"/>
    <rect x="67" y="22" width="126" height="71" rx="4" fill="#bae6fd"/>
    <circle cx="166" cy="40" r="11" fill="#facc15"/>
    <polygon points="67,93 108,45 148,93" fill="#16a34a"/>
    <polygon points="115,93 152,55 193,93" fill="#15803d"/>
  </svg>`;
}

function svgBreeze() {
  return `<svg class="chi-svg" viewBox="0 0 260 105" aria-label="微風吹過示意圖">
    <rect x="6" y="6" width="248" height="93" rx="18" fill="#ecfdf5" stroke="#34d399" stroke-width="2.5"/>
    <path d="M35 38 Q95 22 145 38 T215 34" fill="none" stroke="#10b981" stroke-width="4" stroke-linecap="round"/>
    <path d="M48 60 Q110 46 165 60 T225 56" fill="none" stroke="#059669" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M62 80 Q118 70 168 80" fill="none" stroke="#34d399" stroke-width="3" stroke-linecap="round"/>
    <text x="206" y="84" font-size="24">🍃</text>
  </svg>`;
}

export const CHALLENGES = [
  // ==================== Stage 1: 捉錯別字偵探社 ====================
  {
    id: 's1_q1',
    stageId: 'stage1',
    type: 'typo_spotter',
    tag: '🔍 互動捉錯字',
    prompt: '請先喺句子入面撳出「錯別字」，再揀出正確嘅正字！',
    sentence: '他己經完成了今天的中文功課。',
    wrongIndex: 1,
    wrongChar: '己',
    fixOptions: ['已', '己', '巳', '記'],
    correctFix: '已',
    explanation: '「已經」的「已」要半封口，表示事情完成；「己」全開口，多用於「自己」。'
  },
  {
    id: 's1_q2',
    stageId: 'stage1',
    type: 'choice',
    tag: '💧 部首偵探',
    prompt: '下列哪一組字全部都係「氵」（三點水）部首，意思大多同「水」有關？',
    svg: svgWaterRadical,
    options: ['河、海、洗', '草、花、芽', '跑、跳、踢', '說、話、請'],
    answer: '河、海、洗',
    explanation: '「河、海、洗」都屬於「氵」（三點水）部首，與水流或清潔有關；其餘三組分別是艸部、足部和言部。'
  },
  {
    id: 's1_q3',
    stageId: 'stage1',
    type: 'typo_spotter',
    tag: '🔍 互動捉錯字',
    prompt: '偵探出動！撳出句子入面嘅「錯別字」，並幫佢改正：',
    sentence: '我們必需要愛護大自然的花草。',
    wrongIndex: 3,
    wrongChar: '需',
    fixOptions: ['須', '需', '徐', '許'],
    correctFix: '須',
    explanation: '「必須」（一定要）後面通常接動詞，例如「必須愛護」；「必需」指一定要有的物品，例如「必需品」。'
  },
  {
    id: 's1_q4',
    stageId: 'stage1',
    type: 'choice',
    tag: '🖼️ 量詞配對',
    prompt: '老師把一＿＿＿色彩繽紛的風景畫掛在壁報板上。橫線上應該填哪個量詞？',
    svg: svgPaintingFrame,
    options: ['幅', '副', '雙', '陣'],
    answer: '幅',
    explanation: '畫作、海報、布匹等平面物品用「幅」（巾部）；「副」多用於成套物品（如一副眼鏡）。'
  },
  {
    id: 's1_q5',
    stageId: 'stage1',
    type: 'typo_spotter',
    tag: '🔍 互動捉錯字',
    prompt: '細心睇下句子，撳出寫錯咗嘅字，再揀啱嘅正字：',
    sentence: '公園裏的鮮花開得十分美歷。',
    wrongIndex: 11,
    wrongChar: '歷',
    fixOptions: ['麗', '歷', '厲', '力'],
    correctFix: '麗',
    explanation: '「美麗」的「麗」指漂亮好看；「歷」常用於「歷史」、「日曆（日歷）」、「經歷」。'
  },
  {
    id: 's1_q6',
    stageId: 'stage1',
    type: 'choice',
    tag: '🍃 量詞配對',
    prompt: '突然刮起一＿＿＿清涼的微風，把樹葉吹得沙沙作響。橫線上最適合填哪個量詞？',
    svg: svgBreeze,
    options: ['陣', '件', '條', '座'],
    answer: '陣',
    explanation: '風、雨、香味、掌聲等持續一段時間的現象，最常用量詞「陣」（如一陣微風、一陣掌聲）。'
  },

  // ==================== Stage 2: 成語與字詞閣 ====================
  {
    id: 's2_q1',
    stageId: 'stage2',
    type: 'idiom_builder',
    tag: '🏮 成語拼圖',
    prompt: '按順序點擊 4 張字卡，拼出意思係「死守經驗、只想不勞而獲」嘅成語！',
    hint: '故事講農夫見到野兔撞死在樹樁旁，從此不再耕田，只坐著等野兔再來。',
    targetIdiom: '守株待兔',
    tiles: ['待', '守', '兔', '株'],
    explanation: '「守株待兔」勸勉我們做事要靠自己腳踏實地努力，不可心存僥倖、不勞而獲。'
  },
  {
    id: 's2_q2',
    stageId: 'stage2',
    type: 'choice',
    tag: '🎵 多音字辨析',
    prompt: '「音樂課上，同學們聽見優美的樂曲，心裏都非常快樂。」句中「音樂」和「快樂」的「樂」字，意思分別是？',
    options: [
      '聲音韻律 ／ 歡喜愉快',
      '歡喜愉快 ／ 聲音韻律',
      '兩個都是歡喜愉快',
      '兩個都是聲音韻律'
    ],
    answer: '聲音韻律 ／ 歡喜愉快',
    explanation: '「樂」是多音多義字：在「音樂、樂曲」中指有節奏的聲音（粵音 ngok6）；在「快樂、樂趣」中指開心愉快（粵音 lok6）。'
  },
  {
    id: 's2_q3',
    stageId: 'stage2',
    type: 'idiom_builder',
    tag: '🏮 成語拼圖',
    prompt: '按順序點擊 4 張字卡，拼出形容「做事做到一半就放棄」嘅成語！',
    hint: '提醒我們學習和做事要有恆心，堅持到底才會有成果。',
    targetIdiom: '半途而廢',
    tiles: ['廢', '半', '而', '途'],
    explanation: '「半途而廢」指走到半路就停下來，比喻做事不能堅持到底，中途放棄。'
  },
  {
    id: 's2_q4',
    stageId: 'stage2',
    type: 'sort_bins',
    tag: '⚖️ 詞義分類箱',
    prompt: '先撳一組詞語，再撳下面嘅分類箱，分清「近義詞」同「反義詞」！',
    bins: [
      { id: 'syn', title: '🤝 近義詞（意思相近）' },
      { id: 'ant', title: '⚖️ 反義詞（意思相反）' }
    ],
    items: [
      { id: 'i1', emoji: '😊', label: '快樂 — 高興', bin: 'syn' },
      { id: 'i2', emoji: '🐝', label: '勤勞 — 勤奮', bin: 'syn' },
      { id: 'i3', emoji: '🙇', label: '謙虛 — 驕傲', bin: 'ant' },
      { id: 'i4', emoji: '🦁', label: '勇敢 — 膽小', bin: 'ant' }
    ],
    explanation: '「快樂／高興」和「勤勞／勤奮」意思相近，是近義詞；「謙虛／驕傲」和「勇敢／膽小」意思相反，是反義詞。'
  },
  {
    id: 's2_q5',
    stageId: 'stage2',
    type: 'idiom_builder',
    tag: '🏮 成語拼圖',
    prompt: '按順序點擊 4 張字卡，拼出比喻「做了多餘的事，反而壞事」嘅成語！',
    hint: '古時候有人畫完蛇還多此一舉替蛇加上腳，結果輸掉了比賽。',
    targetIdiom: '畫蛇添足',
    tiles: ['添', '畫', '足', '蛇'],
    explanation: '「畫蛇添足」比喻多此一舉，做了多餘無用的事，反而弄巧反拙。'
  },
  {
    id: 's2_q6',
    stageId: 'stage2',
    type: 'choice',
    tag: '🏦 多音字辨析',
    prompt: '下列哪一個詞語中的「行」字，意思和讀音與「銀行」的「行」（機構／行業）相同？',
    options: ['行業', '行走', '行動', '旅行'],
    answer: '行業',
    explanation: '「銀行、行業」中的「行」指機構或職業類別（粵音 hong4）；「行走、行動、旅行」的「行」則指走路或舉動（粵音 hang4）。'
  },

  // ==================== Stage 3: 標點與修辭坊 ====================
  {
    id: 's3_q1',
    stageId: 'stage3',
    type: 'sort_bins',
    tag: '🌈 修辭分類戰',
    prompt: '將 4 句優美句子分別放入「比喻」或「擬人」修辭寶箱！',
    bins: [
      { id: 'simile', title: '🌈 比喻（把甲比作乙）' },
      { id: 'personify', title: '🧚 擬人（當作人來寫）' }
    ],
    items: [
      { id: 'r1', emoji: '🌙', label: '彎彎的月亮像一條小船。', bin: 'simile' },
      { id: 'r2', emoji: '🌬️', label: '春風輕輕地撫摸著小草的臉。', bin: 'personify' },
      { id: 'r3', emoji: '☁️', label: '白雲彷彿軟綿綿的棉花糖。', bin: 'simile' },
      { id: 'r4', emoji: '🐦', label: '小鳥在枝頭快樂地唱起歌來。', bin: 'personify' }
    ],
    explanation: '用「像、彷彿」把月亮比作小船、把白雲比作棉花糖是「比喻」；寫春風「撫摸」、小鳥「唱歌」則是把事物當作人寫的「擬人」。'
  },
  {
    id: 's3_q2',
    stageId: 'stage3',
    type: 'choice',
    tag: '💬 標點符號',
    prompt: '媽媽笑著對我說□你今天做功課真專心□□ 空格內依次應填上哪組標點符號？',
    options: ['：「 ！」', '，「 。」', '：『 。』', '；「 ？」'],
    answer: '：「 ！」',
    explanation: '引出別人說的話前要用冒號「：」，說話內容用引號「「」」包住；讚嘆語氣句末用感嘆號「！」。'
  },
  {
    id: 's3_q3',
    stageId: 'stage3',
    type: 'sort_bins',
    tag: '🔗 關聯詞分類',
    prompt: '分清句子嘅邏輯關係！將 4 句放入「因果關係」或「轉折關係」：',
    bins: [
      { id: 'cause', title: '🔗 因果關係（原因→結果）' },
      { id: 'contrast', title: '🔀 轉折關係（前後意思轉變）' }
    ],
    items: [
      { id: 'c1', emoji: '☔', label: '因為下雨，所以運動會改期。', bin: 'cause' },
      { id: 'c2', emoji: '🏃', label: '雖然很累，但是他仍堅持跑完。', bin: 'contrast' },
      { id: 'c3', emoji: '📚', label: '由於努力溫習，因此考獲佳績。', bin: 'cause' },
      { id: 'c4', emoji: '⛰️', label: '儘管路途遙遠，可是大家不放棄。', bin: 'contrast' }
    ],
    explanation: '「因為……所以……」、「由於……因此……」表示因果關係；「雖然……但是……」、「儘管……可是……」表示轉折關係。'
  },
  {
    id: 's3_q4',
    stageId: 'stage3',
    type: 'choice',
    tag: '✏️ 頓號運用',
    prompt: '下列哪一句的「頓號（、）」運用最正確？',
    options: [
      '果籃裏有蘋果、香蕉、橙子和葡萄。',
      '我吃過晚飯、就去做功課。',
      '今天天氣很好、我們去公園玩吧。',
      '他很喜歡看書、也很喜歡畫畫。'
    ],
    answer: '果籃裏有蘋果、香蕉、橙子和葡萄。',
    explanation: '頓號「、」用於句子中並列的詞語之間（如多種水果）；分句之間的停頓應該用逗號「，」。'
  },
  {
    id: 's3_q5',
    stageId: 'stage3',
    type: 'sort_bins',
    tag: '🛑 標點小管家',
    prompt: '把 4 個常用標點分類放入「句末標點」或「句中／提示標點」！',
    bins: [
      { id: 'end', title: '🛑 句末標點（結束句子）' },
      { id: 'mid', title: '⏸️ 句中／提示標點' }
    ],
    items: [
      { id: 'p1', emoji: '⭕', label: '句號（。）', bin: 'end' },
      { id: 'p2', emoji: '❓', label: '問號（？）', bin: 'end' },
      { id: 'p3', emoji: '📍', label: '頓號（、）', bin: 'mid' },
      { id: 'p4', emoji: '🗣️', label: '冒號（：）', bin: 'mid' }
    ],
    explanation: '句號（。）和問號（？）用在句子的結尾；頓號（、）分隔並列詞語，冒號（：）用來提示下文或說話內容。'
  },
  {
    id: 's3_q6',
    stageId: 'stage3',
    type: 'choice',
    tag: '✨ 關聯詞運用',
    prompt: '「＿＿＿我們每天多閱讀課外書，＿＿＿能增加詞彙和寫作能力。」橫線上最適合填上哪組關聯詞？',
    options: ['只要……就……', '雖然……但是……', '與其……不如……', '不是……而是……'],
    answer: '只要……就……',
    explanation: '「每天多閱讀」是條件，「增加詞彙和寫作能力」是結果，適合用表示條件關係的「只要……就……」。'
  },

  // ==================== Stage 4: 句子與段落工廠 ====================
  {
    id: 's4_q1',
    stageId: 'stage4',
    type: 'sentence_order',
    tag: '🧩 重組句子',
    prompt: '按正確語序依次點擊詞卡，拼出一句通順完整的句子！',
    targetOrder: ['今天早上，', '我和媽媽', '在公園裏', '一起做早操。'],
    scrambled: ['在公園裏', '今天早上，', '一起做早操。', '我和媽媽'],
    explanation: '標準記敘句順序通常是「時間 → 人物 → 地點 → 事情」：今天早上，我和媽媽在公園裏一起做早操。'
  },
  {
    id: 's4_q2',
    stageId: 'stage4',
    type: 'sort_bins',
    tag: '🗣️ 口語 vs 書面語',
    prompt: '寫作要用規範書面語！將 4 個詞語分類放入「粵語口語」或「規範書面語」：',
    bins: [
      { id: 'cantonese', title: '🗣️ 粵語口語' },
      { id: 'written', title: '📖 規範書面語' }
    ],
    items: [
      { id: 'w1', emoji: '💬', label: '睇書', bin: 'cantonese' },
      { id: 'w2', emoji: '🚶', label: '行街', bin: 'cantonese' },
      { id: 'w3', emoji: '📘', label: '閱讀', bin: 'written' },
      { id: 'w4', emoji: '🔎', label: '遺失', bin: 'written' }
    ],
    explanation: '「睇書」對應書面語「看書／閱讀」，「行街」對應「逛街」；「閱讀」和「遺失」都是規範書面語。'
  },
  {
    id: 's4_q3',
    stageId: 'stage4',
    type: 'sentence_order',
    tag: '🧩 複句重組',
    prompt: '按順序點擊詞卡，組成一句通順的轉折複句！',
    targetOrder: ['雖然今天下著大雨，', '但是小美', '仍然準時', '回到學校上課。'],
    scrambled: ['仍然準時', '雖然今天下著大雨，', '回到學校上課。', '但是小美'],
    explanation: '「雖然……但是……」引領轉折句：雖然今天下著大雨，但是小美仍然準時回到學校上課。'
  },
  {
    id: 's4_q4',
    stageId: 'stage4',
    type: 'choice',
    tag: '📝 規範書面語',
    prompt: '以下哪一句完全使用規範書面語，沒有夾雜粵語口語？',
    options: [
      '昨天我在圖書館裏遺失了水壺。',
      '尋日我喺圖書館唔見咗個水壺。',
      '我同細佬一齊去公園玩韆鞦。',
      '媽媽叫我快啲食飯同沖涼。'
    ],
    answer: '昨天我在圖書館裏遺失了水壺。',
    explanation: '其餘選項含有「尋日、喺、唔見咗、細佬、快啲、沖涼」等粵語口語，寫作時應改為「昨天、在、遺失了、弟弟、快點、洗澡」。'
  },
  {
    id: 's4_q5',
    stageId: 'stage4',
    type: 'sentence_order',
    tag: '🧩 排句成段',
    prompt: '按時間和事情發展順序，依次點擊 4 張句子卡，排成通順的一段話！',
    targetOrder: [
      '星期天早上，爸爸帶我到海灘玩。',
      '我們先在沙灘上堆了一座大城堡。',
      '接著，我們一起在淺水區玩水，非常開心。',
      '黃昏時，我們帶著愉快的心情回家了。'
    ],
    scrambled: [
      '接著，我們一起在淺水區玩水，非常開心。',
      '黃昏時，我們帶著愉快的心情回家了。',
      '星期天早上，爸爸帶我到海灘玩。',
      '我們先在沙灘上堆了一座大城堡。'
    ],
    explanation: '留意時間和連接詞線索：「星期天早上」→「先……」→「接著……」→「黃昏時……回家了」，段落就會井然有序！'
  },
  {
    id: 's4_q6',
    stageId: 'stage4',
    type: 'choice',
    tag: '🎯 段意概括',
    prompt: '閱讀短段：「秋天到了，天氣變得涼爽。果園裏的蘋果紅通通的，梨子黃澄澄的，農夫伯伯笑著忙於收割，到處都是一片豐收的景象。」這段話主要寫甚麼？',
    options: [
      '秋天果園一片豐收的美麗景象',
      '農夫伯伯最喜歡吃蘋果和梨子',
      '秋天的天氣非常炎熱',
      '小朋友相約到果園旅行'
    ],
    answer: '秋天果園一片豐收的美麗景象',
    explanation: '找段意時要留意總結性的中心句——這段結尾點明「到處都是一片豐收的景象」，概括了全段重點。'
  },

  // ==================== Stage 5: 故事閱讀島 ====================
  {
    id: 's5_q1',
    stageId: 'stage5',
    type: 'choice',
    passageId: 'p1',
    tag: '📖 閱讀理解',
    prompt: '在《誠實的小種子》中，為甚麼志明每天細心照顧花籽，花盆裏卻甚麼也沒有長出來？',
    options: [
      '因為老師發的花籽都是煮熟的，不可能發芽',
      '因為志明忘記了給花籽澆水和曬太陽',
      '因為花盆裏的泥土太少了',
      '因為花籽被小鳥偷吃了'
    ],
    answer: '因為老師發的花籽都是煮熟的，不可能發芽',
    explanation: '第四段老師揭曉真相：「其實我發給大家的都是煮熟的花籽，根本不可能發芽！」'
  },
  {
    id: 's5_q2',
    stageId: 'stage5',
    type: 'choice',
    passageId: 'p1',
    tag: '💡 領悟主旨',
    prompt: '故事結尾時，課室裏為甚麼響起熱烈的掌聲？',
    options: [
      '大家讚賞志明誠實，沒有為了贏得比賽而偷偷換花',
      '志明種出了全班最大最紅的花',
      '老師宣佈大家可以提早放學',
      '老師送給每位同學一盆新的花'
    ],
    answer: '大家讚賞志明誠實，沒有為了贏得比賽而偷偷換花',
    explanation: '老師稱讚只有志明沒有偷偷換花，他誠實的品德贏得了大家的尊重與掌聲。'
  },
  {
    id: 's5_q3',
    stageId: 'stage5',
    type: 'sort_bins',
    passageId: 'p1',
    tag: '✅ 故事是非判斷',
    prompt: '細讀《誠實的小種子》，將 4 句描述分類放入「正確」或「錯誤」！',
    bins: [
      { id: 'true', title: '✅ 正確（符合文章）' },
      { id: 'false', title: '❌ 錯誤（不符合文章）' }
    ],
    items: [
      { id: 't1', emoji: '💧', label: '志明每天都按時澆水和曬太陽。', bin: 'true' },
      { id: 't2', emoji: '🌱', label: '老師發的花籽其實都是煮熟的。', bin: 'true' },
      { id: 't3', emoji: '🌺', label: '志明偷偷換了別人的花去比賽。', bin: 'false' },
      { id: 't4', emoji: '😠', label: '老師因為志明沒有種出花而責罵他。', bin: 'false' }
    ],
    explanation: '志明誠實面對空花盆，沒有偷偷換花；老師不但沒有責罵他，還微笑著鼓掌稱讚他才是真正的「小園丁」。'
  },
  {
    id: 's5_q4',
    stageId: 'stage5',
    type: 'choice',
    passageId: 'p3',
    tag: '📖 閱讀理解',
    prompt: '在《小蜜蜂與大熊》中，大熊做了一件甚麼事，讓小蜜蜂非常感謝他？',
    options: [
      '暴風雨後把吹落的蜂巢小心放回高高的樹枝上',
      '每天替小蜜蜂採集花粉和花蜜',
      '替小蜜蜂趕走了森林裏的大灰狼',
      '用樹葉替小蜜蜂搭了一間新房子'
    ],
    answer: '暴風雨後把吹落的蜂巢小心放回高高的樹枝上',
    explanation: '第二段寫道：暴風雨把蜂巢吹落到河邊泥地裏，大熊連忙走過去，小心翼翼地把蜂巢抱起來放回高高的樹枝上。'
  },
  {
    id: 's5_q5',
    stageId: 'stage5',
    type: 'choice',
    passageId: 'p3',
    tag: '💡 寓言道理',
    prompt: '《小蜜蜂與大熊》這個寓言故事主要想告訴我們甚麼道理？',
    options: [
      '互相幫助和懂得感恩分享，可以建立真誠的友誼',
      '大熊只適合住在河邊的泥地裏',
      '下雨天不可以走出森林採蜜',
      '遇到困難時只要逃跑就可以了'
    ],
    answer: '互相幫助和懂得感恩分享，可以建立真誠的友誼',
    explanation: '大熊伸出援手幫助蜜蜂，蜜蜂感恩回贈蜂蜜，雙方由對立變成好朋友，體現互助分享的可貴。'
  },
  {
    id: 's5_q6',
    stageId: 'stage5',
    type: 'sort_bins',
    passageId: 'p3',
    tag: '✅ 故事是非判斷',
    prompt: '細讀《小蜜蜂與大熊》，將 4 句描述分類放入「正確」或「錯誤」！',
    bins: [
      { id: 'true', title: '✅ 正確（符合文章）' },
      { id: 'false', title: '❌ 錯誤（不符合文章）' }
    ],
    items: [
      { id: 'b1', emoji: '🐻', label: '以前大熊總想趁蜜蜂不在時偷吃蜂蜜。', bin: 'true' },
      { id: 'b2', emoji: '🍯', label: '後來蜜蜂每天都送給大熊一小罐蜂蜜。', bin: 'true' },
      { id: 'b3', emoji: '🏠', label: '暴風雨把大熊的木屋吹倒在河邊。', bin: 'false' },
      { id: 'b4', emoji: '🏃', label: '故事最後大熊仍然經常偷吃蜂蜜。', bin: 'false' }
    ],
    explanation: '被暴風雨吹落的是蜜蜂的蜂巢，而且故事最後大熊成為蜂巢守護者，再也不偷吃蜂蜜了。'
  }
];

// 自由練字室：小三常錯難寫字臨摹字庫
export const TRICKY_CHARS = [
  { char: '厲', radical: '厂部', words: '厲害、嚴厲', tip: '留意入面係「萬」，唔好寫錯做「歷」呀！' },
  { char: '妨', radical: '女部', words: '不妨、妨礙', tip: '左邊係「女」字旁，唔好寫成「訪」或「防」。' },
  { char: '鮮', radical: '魚部', words: '新鮮、鮮花', tip: '左「魚」右「羊」，四點底寫得整齊均勻。' },
  { char: '富', radical: '宀部', words: '豐富、富強', tip: '寶蓋頭下係「一、口、田」，唔好漏寫「一」！' },
  { char: '須', radical: '頁部', words: '必須、須知', tip: '左邊三撇「彡」，右邊「頁」，表示一定要。' },
  { char: '敢', radical: '攴部', words: '勇敢、敢於', tip: '右邊係反文旁「攵」，唔好寫錯做「文」。' },
  { char: '謝', radical: '言部', words: '感謝、多謝', tip: '左「言」中「身」右「寸」，三部分要勻稱！' },
  { char: '舞', radical: '舛部', words: '跳舞、飛舞', tip: '上面四個直畫要排整齊，下面係「舛」部。' }
];

// 成語故事發聲卡（點擊即可播放廣東話意思與例句）
export const IDIOM_CARDS = [
  {
    idiom: '守株待兔',
    emoji: '🐇',
    meaning: '比喻死守經驗、不知變通，或只想不勞而獲。',
    example: '學習要靠自己努力溫習，不能守株待兔。'
  },
  {
    idiom: '半途而廢',
    emoji: '🏃',
    meaning: '比喻做事做到一半就放棄，不能堅持到底。',
    example: '學彈琴遇到困難時，我們不應該半途而廢。'
  },
  {
    idiom: '畫蛇添足',
    emoji: '🐍',
    meaning: '比喻做了多餘的事，不但無益反而弄巧反拙。',
    example: '這篇文章已經很精彩，再加多餘句子反而畫蛇添足。'
  },
  {
    idiom: '井底之蛙',
    emoji: '🐸',
    meaning: '比喻見識短淺、眼界狹窄的人。',
    example: '多閱讀課外書能增廣見聞，才不會成為井底之蛙。'
  },
  {
    idiom: '掩耳盜鈴',
    emoji: '🔔',
    meaning: '比喻自己欺騙自己，以為別人不知道。',
    example: '做錯事不承認只會像掩耳盜鈴一樣，騙不了別人。'
  },
  {
    idiom: '拔苗助長',
    emoji: '🌱',
    meaning: '比喻急於求成，不顧規律反而把事情弄壞。',
    example: '學習需要循序漸進，切忌拔苗助長。'
  },
  {
    idiom: '狐假虎威',
    emoji: '🦊',
    meaning: '比喻借著別人的威勢來欺負或嚇唬人。',
    example: '狐狸借著老虎的威風嚇跑小動物，真是狐假虎威。'
  },
  {
    idiom: '亡羊補牢',
    emoji: '🐑',
    meaning: '比喻犯錯或受損後及時補救，還不算太遲。',
    example: '發現錯題後立刻改正重溫，正是亡羊補牢的好習慣。'
  }
];
