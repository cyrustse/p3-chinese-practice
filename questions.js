// 香港教育局《中國語文教育學習領域課程指引》小三中文題庫與閱讀篇章

export const STRAND_META = {
  vocab: {
    id: 'vocab',
    label: '字詞與語基',
    color: '#059669',
    bg: '#ecfdf5',
    icon: '📝',
    notes: [
      '錯別字辨析：注意形近字與同音字（例如：「已經」不能寫成「己經」，「必須」不能寫成「必需」）。',
      '量詞運用：配合名詞特性選擇準確量詞，如「一幅畫」、「一陣微風」、「一場大雨」、「一盞明燈」。',
      '近義詞與反義詞：先理解詞語意思，再比較程度與感情色彩（例如：「謙虛」的反義詞是「驕傲」）。',
      '成語故事：結合教育局第一學習階段建議篇章（如《守株待兔》），記住成語背後的道理。'
    ]
  },
  grammar: {
    id: 'grammar',
    label: '標點與句式',
    color: '#2563eb',
    bg: '#eff6ff',
    icon: '✍️',
    notes: [
      '標點符號：說話內容前用冒號「：」，說話內容用引號「「」」包住；並列詞語之間用頓號「、」。',
      '關聯詞：因果用「因為……所以……」、轉折用「雖然……但是……」、遞進用「不但……而且……」、假設用「如果……就……」。',
      '修辭手法：「比喻」（明喻常用「像、好像、彷彿」）是將甲事物比作乙事物；「擬人」是把動物或死物寫成好像人一樣有動作或情感。',
      '擴寫與重組句子：先找出「誰＋做什麼」，再加入時間、地點、形容詞使句子更豐富。'
    ]
  },
  paragraph: {
    id: 'paragraph',
    label: '段落與書面語',
    color: '#7c3aed',
    bg: '#f5f3ff',
    icon: '🧩',
    notes: [
      '規範書面語：寫作與答題時避免受粵語口語影響（例如：「睇書」→「看書／閱讀」、「行街」→「逛街」、「唔見咗」→「遺失了」）。',
      '排句成段：先找「總起句／起因」，再按「時間先後」或「事情發展順序」排列，最後放「結果／感受」。',
      '段意概括：留意段落開頭和結尾的中心句，歸納「誰做了什麼事、結果如何」。'
    ]
  },
  reading: {
    id: 'reading',
    label: '閱讀理解',
    color: '#d97706',
    bg: '#fffbeb',
    icon: '📖',
    notes: [
      '三步閱讀法：1. 先看題目關鍵詞；2. 帶著問題細讀文章，找出相關段落；3. 用規範書面語作答。',
      '推測詞義：遇到不認識的詞語，可從前後文句的意思推斷。',
      '領悟主旨：記敘文通常想告訴我們一個道理或感受（例如誠實、愛護環境、堅持等品德情意）。'
    ]
  }
};

export const PASSAGES = {
  p1: {
    id: 'p1',
    title: '《誠實的小種子》',
    tag: '記敘文・品德情意',
    paragraphs: [
      '春天來了，老師發給每位同學一顆花籽，說：「三個月後，誰種出的花最美麗，誰就是班上的『小園丁』。」',
      '志明每天都細心照顧花盆，按時澆水、曬太陽，可是過了兩個月，泥土裏還是甚麼也沒有長出來。他看見別的同學的花盆都開滿了紅花和黃花，心裏既著急又難過。',
      '到了比賽那天，志明捧著空空的花盆走進課室，低著頭對老師說：「對不起，我每天都很用心照顧，但花籽始終沒有發芽。」',
      '想不到老師卻微笑著鼓掌，對大家說：「其實我發給大家的都是煮熟的花籽，根本不可能發芽！只有志明沒有偷偷換上別的花，他才是真正的『小園丁』。」課室裏頓時響起熱烈的掌聲。'
    ]
  },
  p2: {
    id: 'p2',
    title: '《香港的郊野公園》',
    tag: '說明短文・生活常識',
    paragraphs: [
      '香港雖然高樓大廈林立，但其實有約四成的土地被劃為郊野公園，是市民假日親親大自然的好去處。',
      '在郊野公園裏，我們可以沿著家樂徑漫步，欣賞青翠的山巒和清澈的溪水，有時還能看見松鼠在樹梢跳躍，或是色彩斑斕的蝴蝶在花叢間飛舞。',
      '不過，遊覽郊野公園時，我們必須遵守「自己垃圾自己帶走」的守則，也不要隨意採摘野花或餵飼野生動物，這樣才能保護美麗的大自然，讓動植物安心生長。'
    ]
  },
  p3: {
      "id": "p3",
      "title": "《小蜜蜂與大熊》",
      "tag": "寓言故事・互助分享",
      "paragraphs": [
          "森林裏住著一隻愛吃蜂蜜的大熊，和一群勤勞的小蜜蜂。以前大熊總想趁小蜜蜂不在時偷吃蜂蜜，結果每次都被蜜蜂追得滿山跑。",
          "有一天，暴風雨把蜜蜂的蜂巢吹落到河邊的泥地裏。大熊看見了，連忙走過去，用粗壯的手臂小心翼翼地把蜂巢抱起來，放回高高的樹枝上。",
          "小蜜蜂們非常感謝大熊，從此每天都會送給他一小罐香甜的蜂蜜；而大熊也成了蜂巢的守護者，再也不偷吃蜂蜜了。大家都成了森林裏的好朋友。"
      ]
  },
  p4: {
      "id": "p4",
      "title": "《愛護我們的眼睛》",
      "tag": "說明短文・健康生活",
      "paragraphs": [
          "眼睛是我們探索世界的重要窗口，讓我們能夠看清五彩繽紛的風景、閱讀有趣的圖書。",
          "可是，如果我們經常在光線不足的地方看書，或者長時間近距離盯著平板電腦和手機螢幕，眼睛就很容易感到疲勞，甚至出現近視。",
          "為了保護視力，我們應該遵守「三個一」原則：眼離書本一尺、胸離桌邊一拳、手離筆尖一寸。每閱讀三十分鐘，就應該遠眺綠色植物，讓眼睛好好休息。"
      ]
  },
  p5: {
      "id": "p5",
      "title": "《中秋節的燈籠》",
      "tag": "生活記敘・中華文化",
      "paragraphs": [
          "農曆八月十五是中華民族的傳統節日——中秋節。這一天，月亮又圓又亮，象徵著一家人團圓美滿。",
          "晚上，我和弟弟提著爺爺親手製作的小兔燈籠，和父母一起到公園賞月。微風輕輕吹過，樹影婆娑，公園裏到處都是小朋友的歡笑聲。",
          "我們坐在草地上，一邊品嚐香甜的月餅和清涼的柚子，一邊聽爺爺講「嫦娥奔月」的神話故事。這個溫馨的中秋夜令我十分難忘。"
      ]
  },
  p6: {
      "id": "p6",
      "title": "《小水滴的旅行》",
      "tag": "自然科普・環境知識",
      "paragraphs": [
          "在大海裏，住著一顆好奇的小水滴。一天早上，太陽公公發出溫暖的陽光，把小水滴照得暖洋洋的。小水滴變得越來越輕，慢慢化作水蒸氣，飛上了藍天。",
          "在天空中，它遇見了許多小水滴朋友，大家聚在一起，變成了一朵朵潔白的雲。後來氣溫變冷，雲朵變得沉重起來，小水滴便化作雨點，紛紛落回大地。",
          "雨點滋潤了乾渴的泥土和花草，最後又順著小溪流回大海，準備開始下一次奇妙的旅行。"
      ]
  },
  p7: {
      "id": "p7",
      "title": "《圖書館的小義工》",
      "tag": "記敘文・服務與責任",
      "paragraphs": [
          "這個學期，我報名參加了學校的「圖書館小義工」團隊。每逢星期二和星期四的小息，我都會準時到圖書館報到，協助整理書架。",
          "剛開始時，我看見滿桌還回來的圖書，覺得有點手忙腳亂。幸好圖書館老師耐心地教我怎樣按照書脊上的分類編號，把故事書、科學書和繪本整齊地放回原位。",
          "昨天，一位一年級的小同學在書架旁焦急地四處張望。我主動上前詢問，原來他想找一本介紹恐龍的圖畫書。我很快便幫他找到了，他高興地向我道謝。那一刻，我深深體會到「助人為快樂之本」的滋味。"
      ]
  },
  p8: {
      "id": "p8",
      "title": "《奇妙的珊瑚礁》",
      "tag": "自然科普・海洋保育",
      "paragraphs": [
          "在清澈溫暖的淺海裏，藏著一座座五彩繽紛的「海底花園」——珊瑚礁。許多人以為珊瑚是植物，其實牠們是由無數微小的海洋動物「珊瑚蟲」日積月累建造而成的。",
          "珊瑚礁被稱為「海洋中的熱帶雨林」，雖然只佔海洋面積很小的一部分，卻為小丑魚、海龜和海星等數以千計的海洋生物提供棲息地和食物。",
          "可惜近年海水變暖加上海洋垃圾增多，令不少珊瑚出現白化現象。我們在日常生活中減少使用即棄塑膠，到海灘遊玩時不亂拋垃圾，就能為保護這片美麗的海底世界出一分力。"
      ]
  }
};

export const QUESTIONS = [
  // ================= 一、字詞與語基 (9題綜合 + 3題額外) =================
  {
    id: 'c1',
    strand: 'vocab',
    strandLabel: '字詞與語基',
    topic: '錯別字辨析',
    type: 'choice',
    inComprehensive: true,
    prompt: '下列哪一個句子「沒有」錯別字？',
    options: [
      '我己經完成今天的中文功課了。',
      '小貓在太陽底下懶洋洋地睡覺。',
      '這道數學題很深，我完全不青礎。',
      '我們要愛錫時間，不要浪費光陰。'
    ],
    answer: '小貓在太陽底下懶洋洋地睡覺。',
    steps: [
      '選項 A：「己經」應寫作「已經」。',
      '選項 C：「青礎」應寫作「清楚」。',
      '選項 D：「愛錫」應寫作「愛惜」。',
      '只有選項 B 完全沒有錯別字！'
    ]
  },
  {
    id: 'c2',
    strand: 'vocab',
    strandLabel: '字詞與語基',
    topic: '錯別字改正',
    type: 'text',
    inComprehensive: true,
    prompt: '找出句子中的錯別字，並寫出正確的字：「我們做人要勇感面對困難。」（只需填寫正確的 1 個字）',
    answers: ['敢'],
    placeholder: '輸入正確的字',
    steps: [
      '句中的「勇感」是錯別字。',
      '正確寫法是「勇敢」（「敢」字表示有膽量、不退縮）。'
    ]
  },
  {
    id: 'c3',
    strand: 'vocab',
    strandLabel: '字詞與語基',
    topic: '部首認識',
    type: 'choice',
    inComprehensive: true,
    prompt: '「感謝」的「謝」字，它的部首是什麼？',
    options: ['身', '寸', '言', '射'],
    answer: '言',
    steps: [
      '「謝」字左邊是「言」字旁（訁），與說話、表達謝意有關。',
      '所以「謝」的部首是「言」部。'
    ]
  },
  {
    id: 'c4',
    strand: 'vocab',
    strandLabel: '字詞與語基',
    topic: '量詞運用',
    type: 'choice',
    inComprehensive: true,
    prompt: '選出最適合填入橫線上的量詞：「天上掛著一＿＿＿彎彎的月亮。」',
    options: ['輪', '幅', '陣', '條'],
    answer: '輪',
    steps: [
      '形容太陽、月亮通常用量詞「輪」（一輪明月／一輪紅日）。',
      '「幅」多用於圖畫，「陣」多用於風雨，「條」多用於長形物件。'
    ]
  },
  {
    id: 'c5',
    strand: 'vocab',
    strandLabel: '字詞與語基',
    topic: '量詞填充',
    type: 'text',
    inComprehensive: true,
    prompt: '在橫線上填上合適的量詞：「妹妹在視藝課上畫了一＿＿＿美麗的風景畫。」（只需填寫 1 個字）',
    answers: ['幅', '張'],
    placeholder: '輸入量詞',
    steps: [
      '形容圖畫、地圖等平面作品，最常用量詞「幅」（一幅風景畫），亦可接受「張」。'
    ]
  },
  {
    id: 'c6',
    strand: 'vocab',
    strandLabel: '字詞與語基',
    topic: '反義詞',
    type: 'choice',
    inComprehensive: true,
    prompt: '「謙虛」的反義詞是什麼？',
    options: ['誠實', '驕傲', '勇敢', '勤勞'],
    answer: '驕傲',
    steps: [
      '「謙虛」指虛心、不自大；相反意思就是自高自大，即「驕傲」。'
    ]
  },
  {
    id: 'c7',
    strand: 'vocab',
    strandLabel: '字詞與語基',
    topic: '近義詞',
    type: 'choice',
    inComprehensive: true,
    prompt: '句子中「仔細」一詞可以用哪個詞語替換而意思不變？「小美仔細地檢查試卷。」',
    options: ['馬虎', '細心', '迅速', '大意'],
    answer: '細心',
    steps: [
      '「仔細」表示非常小心、留神，與「細心」意思相近。',
      '「馬虎」和「大意」都是它的反義詞。'
    ]
  },
  {
    id: 'c8',
    strand: 'vocab',
    strandLabel: '字詞與語基',
    topic: '成語故事',
    type: 'choice',
    inComprehensive: true,
    prompt: '《守株待兔》這個成語故事告訴我們什麼道理？（教育局第一學習階段建議篇章）',
    options: [
      '只要有耐心，幸運就會一直降臨。',
      '不應存有僥倖心理，妄想不勞而獲。',
      '種田時要小心兔子撞到樹幹。',
      '遇到困難時應該請朋友幫忙。'
    ],
    answer: '不應存有僥倖心理，妄想不勞而獲。',
    steps: [
      '故事中的農夫偶爾撿到一隻撞死在樹樁的兔子，便放棄耕作天天守著樹樁。',
      '這比喻墨守成規，或存有僥倖心理、妄想不勞而獲。'
    ]
  },
  {
    id: 'c9',
    strand: 'vocab',
    strandLabel: '字詞與語基',
    topic: '多音字辨析',
    type: 'choice',
    inComprehensive: true,
    prompt: '下列哪個詞語中的「重」字，讀音與「重量」的「重」相同？（粵語：zung6／普通話：zhòng）',
    options: ['重新', '重複', '重要', '重寫'],
    answer: '重要',
    steps: [
      '「重量」、「重要」中的「重」表示分量大、要緊（粵音：zung6）。',
      '「重新」、「重複」、「重寫」中的「重」表示再一次（粵音：cung4）。'
    ]
  },

  // ================= 二、標點與句式 (6題綜合 + 2題額外) =================
  {
    id: 'c10',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '標點符號',
    type: 'choice',
    inComprehensive: true,
    prompt: '下列哪一句的標點符號使用完全正確？',
    options: [
      '媽媽問我：「你今天帶了雨傘嗎。」',
      '媽媽問我：「你今天帶了雨傘嗎？」',
      '媽媽問我，：「你今天帶了雨傘嗎？」',
      '媽媽問我「：你今天帶了雨傘嗎？」'
    ],
    answer: '媽媽問我：「你今天帶了雨傘嗎？」',
    steps: [
      '說話前用冒號「：」，說話內容用引號「「」」括起來。',
      '「你今天帶了雨傘嗎」是問句，句末應用問號「？」並放在引號裏面。'
    ]
  },
  {
    id: 'c11',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '標點符號（頓號）',
    type: 'choice',
    inComprehensive: true,
    prompt: '句子中的「□」應填上什麼標點符號？「超級市場有蘋果□橙□香蕉和西瓜等水果。」',
    options: ['，', '、', '。', '；'],
    answer: '、',
    steps: [
      '「蘋果」、「橙」、「香蕉」是並列的詞語，並列詞語之間要用頓號「、」隔開。'
    ]
  },
  {
    id: 'c12',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '關聯詞運用',
    type: 'choice',
    inComprehensive: true,
    prompt: '選出最適合的關聯詞：「＿＿＿明天是星期天，＿＿＿我們不用上學。」',
    options: [
      '雖然……但是……',
      '因為……所以……',
      '不但……而且……',
      '如果……才……'
    ],
    answer: '因為……所以……',
    steps: [
      '前半句「明天是星期天」是原因，後半句「我們不用上學」是結果。',
      '表示因果關係，應使用「因為……所以……」。'
    ]
  },
  {
    id: 'c13',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '關聯詞運用',
    type: 'choice',
    inComprehensive: true,
    prompt: '選出最適合的關聯詞：「爺爺＿＿＿年紀大了，＿＿＿身體依然很健康。」',
    options: [
      '因為……所以……',
      '不但……而且……',
      '雖然……但是……',
      '既然……就……'
    ],
    answer: '雖然……但是……',
    steps: [
      '前半句說「年紀大了」，後半句卻「身體依然很健康」，前後意思形成轉折。',
      '表示轉折關係，應使用「雖然……但是……」。'
    ]
  },
  {
    id: 'c14',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '修辭手法（比喻／擬人）',
    type: 'choice',
    inComprehensive: true,
    prompt: '「花兒在微風中快樂地跳起舞來。」這句運用了什麼修辭手法？',
    options: ['比喻', '擬人', '排比', '誇張'],
    answer: '擬人',
    steps: [
      '句子把「花兒」寫成好像人一樣會「快樂地跳舞」。',
      '把動物或植物寫成具有人的動作或情感，叫做「擬人」。'
    ]
  },
  {
    id: 'c15',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '修辭手法',
    type: 'choice',
    inComprehensive: true,
    prompt: '「平靜的湖面好像一面大鏡子。」這句運用了什麼修辭手法？',
    options: ['擬人', '比喻', '反問', '設問'],
    answer: '比喻',
    steps: [
      '句子用「好像」把「平靜的湖面」（本體）比作「一面大鏡子」（喻體）。',
      '這是「比喻」（明喻）的修辭手法。'
    ]
  },

  // ================= 三、段落與書面語 (4題綜合 + 1題額外) =================
  {
    id: 'c16',
    strand: 'paragraph',
    strandLabel: '段落與書面語',
    topic: '規範書面語',
    type: 'choice',
    inComprehensive: true,
    prompt: '根據香港小學規範書面語，下列哪一句最恰當？（避免粵語口語入文）',
    options: [
      '我昨日唔記得帶水壺返學。',
      '哥哥最喜歡在圖書館睇書。',
      '星期日，我和家人一起去逛街。',
      '這件衣服很靚，我想買給媽媽。'
    ],
    answer: '星期日，我和家人一起去逛街。',
    steps: [
      '選項 A：「唔記得」、「返學」是口語，書面語應寫「忘記」、「上學」。',
      '選項 B：「睇書」是口語，書面語應寫「看書／閱讀」。',
      '選項 D：「靚」是口語，書面語應寫「漂亮／美麗」。',
      '選項 C 完全符合規範書面語。'
    ]
  },
  {
    id: 'c17',
    strand: 'paragraph',
    strandLabel: '段落與書面語',
    topic: '重組句子',
    type: 'choice',
    inComprehensive: true,
    prompt: '把下列詞語重組成通順的句子：「小鳥／在／枝頭上／清晨／唱歌／快樂地」',
    options: [
      '小鳥在唱歌清晨枝頭上快樂地。',
      '清晨，小鳥在枝頭上快樂地唱歌。',
      '枝頭上小鳥清晨快樂地在唱歌。',
      '在枝頭上快樂地唱歌清晨小鳥。'
    ],
    answer: '清晨，小鳥在枝頭上快樂地唱歌。',
    steps: [
      '中文句子常見順序：時間（清晨）＋ 主語（小鳥）＋ 地點（在枝頭上）＋ 情態（快樂地）＋ 動作（唱歌）。',
      '所以最通順的是「清晨，小鳥在枝頭上快樂地唱歌。」'
    ]
  },
  {
    id: 'c18',
    strand: 'paragraph',
    strandLabel: '段落與書面語',
    topic: '排句成段',
    type: 'choice',
    inComprehensive: true,
    prompt: '把下列句子排成意思連貫的一段話：\n(1) 接著，他把書包整理好，才上床睡覺。\n(2) 吃過晚飯後，志華便坐在書桌前做功課。\n(3) 遇到不懂的題目，他會主動請教爸爸。\n(4) 不知不覺，他終於把所有功課完成了。',
    options: [
      '(2) → (3) → (4) → (1)',
      '(2) → (4) → (3) → (1)',
      '(3) → (2) → (1) → (4)',
      '(1) → (2) → (3) → (4)'
    ],
    answer: '(2) → (3) → (4) → (1)',
    steps: [
      '先寫開始做功課：(2) 吃過晚飯後坐下來做功課。',
      '再寫做功課的過程：(3) 遇到不懂就問爸爸 → (4) 終於完成所有功課。',
      '最後寫完成後的事：(1) 接著整理書包睡覺。'
    ]
  },
  {
    id: 'c19',
    strand: 'paragraph',
    strandLabel: '段落與書面語',
    topic: '段意理解',
    type: 'choice',
    inComprehensive: true,
    prompt: '閱讀下面一段話，選出最能概括段意的句子：\n「每天早上，太陽還沒完全升起，清潔工人已經拿著掃帚在街道上工作。不論刮風還是下雨，他們總是默默地把街道打掃得乾乾淨淨，讓我們有一個整潔的社區。」',
    options: [
      '讚美清潔工人辛勤工作，為我們保持社區整潔。',
      '介紹太陽升起時街道上的美麗景色。',
      '說明刮風和下雨天打掃街道有多危險。',
      '提醒小朋友不要在街道上亂拋垃圾。'
    ],
    answer: '讚美清潔工人辛勤工作，為我們保持社區整潔。',
    steps: [
      '全段圍繞清潔工人每天早起、不論風雨都默默打掃街道，表達對他們辛勤付出的讚美。'
    ]
  },

  // ================= 四、閱讀理解 (6題綜合 + 2題額外) =================
  {
    id: 'c20',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '閱讀理解（一）',
    passageId: 'p1',
    type: 'choice',
    inComprehensive: true,
    prompt: '在《誠實的小種子》中，為什麼志明種了兩個月還是什麼也沒有長出來？',
    options: [
      '因為志明忘記給花籽澆水和曬太陽。',
      '因為老師發給大家的花籽都是煮熟的。',
      '因為課室裏的泥土不夠肥沃。',
      '因為志明不小心把花籽弄丟了。'
    ],
    answer: '因為老師發給大家的花籽都是煮熟的。',
    steps: [
      '從第 4 段老師的話可以找到答案：「其實我發給大家的都是煮熟的花籽，根本不可能發芽！」'
    ]
  },
  {
    id: 'c21',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '閱讀理解（一）',
    passageId: 'p1',
    type: 'choice',
    inComprehensive: true,
    prompt: '比賽那天，志明捧著空空的花盆走進課室時心情怎樣？（結合第 2、3 段）',
    options: [
      '得意洋洋',
      '難過又害怕（低著頭道歉）',
      '十分憤怒',
      '毫不在乎'
    ],
    answer: '難過又害怕（低著頭道歉）',
    steps: [
      '第 2 段提到他「心裏既著急又難過」，第 3 段他「低著頭對老師說：『對不起……』」，可見他當時既難過又有點愧疚害怕。'
    ]
  },
  {
    id: 'c22',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '閱讀理解（一）',
    passageId: 'p1',
    type: 'choice',
    inComprehensive: true,
    prompt: '老師最後選志明為真正的「小園丁」，這個故事想告訴我們什麼道理？',
    options: [
      '種花之前要先煮熟花籽。',
      '做人要誠實，不要為了贏得比賽而欺騙別人。',
      '只要天天澆水，什麼花都能開出來。',
      '參加比賽一定要帶一個漂亮的花盆。'
    ],
    answer: '做人要誠實，不要為了贏得比賽而欺騙別人。',
    steps: [
      '其他同學為了贏而偷偷換上別的花，只有志明誠實地捧著空花盆承認沒有發芽，所以得到老師讚賞。'
    ]
  },
  {
    id: 'c23',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '閱讀理解（二）',
    passageId: 'p2',
    type: 'choice',
    inComprehensive: true,
    prompt: '根據《香港的郊野公園》，香港大約有多少土地被劃為郊野公園？',
    options: ['約兩成', '約四成', '約六成', '約八成'],
    answer: '約四成',
    steps: [
      '第 1 段清楚寫明：「其實有約四成的土地被劃為郊野公園」。'
    ]
  },
  {
    id: 'c24',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '閱讀理解（二）',
    passageId: 'p2',
    type: 'choice',
    inComprehensive: true,
    prompt: '第 2 段中的「色彩斑斕」是什麼意思？',
    options: [
      '顏色非常單調',
      '顏色豐富、燦爛多彩',
      '體型非常巨大',
      '飛行的速度很快'
    ],
    answer: '顏色豐富、燦爛多彩',
    steps: [
      '「色彩斑斕」用來形容蝴蝶翅膀的顏色豐富多樣、鮮豔奪目。'
    ]
  },
  {
    id: 'c25',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '閱讀理解（二）',
    passageId: 'p2',
    type: 'choice',
    inComprehensive: true,
    prompt: '根據第 3 段，下列哪一項「不是」遊覽郊野公園時應該遵守的守則？',
    options: [
      '自己垃圾自己帶走',
      '不要隨意採摘野花',
      '不要餵飼野生動物',
      '把漂亮的野花摘回家插花'
    ],
    answer: '把漂亮的野花摘回家插花',
    steps: [
      '第 3 段提醒我們「不要隨意採摘野花」，所以把野花摘回家是不應該的行為。'
    ]
  },

  // ================= 額外課題加強題 (按課題溫習時出現) =================
  {
    id: 'c26',
    strand: 'vocab',
    strandLabel: '字詞與語基',
    topic: '錯別字改正',
    type: 'text',
    inComprehensive: false,
    prompt: '找出句子中的錯別字，並寫出正確的字：「上課時，我們要專心聆聽老師的講解，不應隨便講話，否則會防礙其他同學。」（只需填寫正確的 1 個字）',
    answers: ['妨'],
    placeholder: '輸入正確的字',
    steps: [
      '「防礙」應寫作「妨礙」（「妨」是女字旁，指阻礙、干擾）。'
    ]
  },
  {
    id: 'c27',
    strand: 'vocab',
    strandLabel: '字詞與語基',
    topic: '成語運用',
    type: 'choice',
    inComprehensive: false,
    prompt: '選出最適合填入橫線上的成語：「做事要有恆心，如果＿＿＿，就永遠不會成功。」',
    options: ['專心致志', '半途而廢', '守株待兔', '聚精會神'],
    answer: '半途而廢',
    steps: [
      '「半途而廢」指做事情沒做到一半就放棄，剛好與「有恆心」相反。'
    ]
  },
  {
    id: 'c28',
    strand: 'vocab',
    strandLabel: '字詞與語基',
    topic: '量詞運用',
    type: 'choice',
    inComprehensive: false,
    prompt: '「一＿＿＿清涼的微風吹過，令人感到十分舒服。」',
    options: ['張', '陣', '座', '顆'],
    answer: '陣',
    steps: [
      '形容風、雨、掌聲、笑聲等持續一會兒的現象，常用量詞「陣」（一陣微風）。'
    ]
  },
  {
    id: 'c29',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '擴寫句子',
    type: 'choice',
    inComprehensive: false,
    prompt: '把「弟弟看書。」擴寫成更具體生動的句子，下列哪一句最適合？',
    options: [
      '弟弟看。',
      '星期六下午，弟弟在書房裏津津有味地看故事書。',
      '弟弟看書和弟弟寫字。',
      '書被弟弟看見了。'
    ],
    answer: '星期六下午，弟弟在書房裏津津有味地看故事書。',
    steps: [
      '擴寫句子可以加上「時間（星期六下午）」、「地點（在書房裏）」、「情態（津津有味地）」及「具體物件（故事書）」。'
    ]
  },
  {
    id: 'c30',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '關聯詞運用',
    type: 'choice',
    inComprehensive: false,
    prompt: '「這條裙子＿＿＿款式漂亮，＿＿＿價錢很便宜。」',
    options: [
      '雖然……但是……',
      '不但……而且……',
      '因為……所以……',
      '如果……就……'
    ],
    answer: '不但……而且……',
    steps: [
      '「款式漂亮」和「價錢便宜」是兩個優點進一步疊加，屬遞進關係，應使用「不但……而且……」。'
    ]
  },
  {
    id: 'c31',
    strand: 'paragraph',
    strandLabel: '段落與書面語',
    topic: '排句成段',
    type: 'choice',
    inComprehensive: false,
    prompt: '把下列句子排成通順的一段：\n(1) 我們先把水果洗乾淨，再切成小塊。\n(2) 星期天，媽媽教我做水果沙律。\n(3) 最後淋上沙律醬拌勻，就大功告成了。\n(4) 接著把它們放進大碗裏。',
    options: [
      '(2) → (1) → (4) → (3)',
      '(1) → (2) → (4) → (3)',
      '(2) → (4) → (1) → (3)',
      '(2) → (1) → (3) → (4)'
    ],
    answer: '(2) → (1) → (4) → (3)',
    steps: [
      '先交代事件起因：(2) 媽媽教我做水果沙律。',
      '跟住按先後詞「先……再……」→「接著……」→「最後……」排列：(1) → (4) → (3)。'
    ]
  },
  {
    id: 'c32',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '閱讀理解（一）',
    passageId: 'p1',
    type: 'choice',
    inComprehensive: false,
    prompt: '在《誠實的小種子》中，老師聽到志明說花籽沒有發芽後，有什麼反應？',
    options: [
      '責罵志明沒有好好種花',
      '微笑著鼓掌',
      '感到非常失望',
      '再給他一顆新的花籽'
    ],
    answer: '微笑著鼓掌',
    steps: [
      '第 4 段開頭寫道：「想不到老師卻微笑著鼓掌」。'
    ]
  },
  {
    id: 'c33',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '閱讀理解（二）',
    passageId: 'p2',
    type: 'choice',
    inComprehensive: false,
    prompt: '在《香港的郊野公園》中，我們在郊野公園「不會」看到文章提及的哪種動物？',
    options: ['松鼠', '蝴蝶', '大熊貓', '野生動物'],
    answer: '大熊貓',
    steps: [
      '第 2 段提及在郊野公園能看見「松鼠」和「蝴蝶」，第 3 段提及「野生動物」，全文沒有提及「大熊貓」。'
    ]
  },
  {
      "id": "c34",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "錯別字辨析",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "下列哪一個詞語「沒有」錯別字？",
      "options": [
          "再接再厲",
          "再接再勵",
          "在接再厲",
          "再接再利"
      ],
      "answer": "再接再厲",
      "steps": [
          "「再接再厲」的「厲」指磨礪、奮勉，不可寫成「勵」或「利」。"
      ]
  },
  {
      "id": "c35",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "錯別字辨析",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "下列哪一個詞語「沒有」錯別字？",
      "options": [
          "刻苦耐勞",
          "克苦耐勞",
          "刻苦耐牢",
          "刻苦奈勞"
      ],
      "answer": "刻苦耐勞",
      "steps": [
          "「刻苦耐勞」指不怕艱苦和勞累。"
      ]
  },
  {
      "id": "c36",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "錯別字辨析",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "下列哪一個詞語「沒有」錯別字？",
      "options": [
          "不厭其煩",
          "不厭其凡",
          "不厭奇煩",
          "不燕其煩"
      ],
      "answer": "不厭其煩",
      "steps": [
          "「不厭其煩」指不嫌煩瑣，很有耐性。"
      ]
  },
  {
      "id": "c37",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "錯別字辨析",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "下列哪一個詞語「沒有」錯別字？",
      "options": [
          "一絲不苟",
          "一絲不夠",
          "一私不苟",
          "一絲不狗"
      ],
      "answer": "一絲不苟",
      "steps": [
          "「一絲不苟」形容做事十分認真細心。"
      ]
  },
  {
      "id": "c38",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "錯別字辨析",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "下列哪一個詞語「沒有」錯別字？",
      "options": [
          "聚精會神",
          "巨精會神",
          "聚精匯神",
          "聚清會神"
      ],
      "answer": "聚精會神",
      "steps": [
          "「聚精會神」指集中精神。"
      ]
  },
  {
      "id": "c39",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "錯別字辨析",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "下列哪一個詞語「有」錯別字？",
      "options": [
          "興高采烈",
          "專心致志",
          "大驚小怪",
          "穿流不息"
      ],
      "answer": "穿流不息",
      "steps": [
          "正確寫法應為「川流不息」（「川」指河流）。"
      ]
  },
  {
      "id": "c40",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "錯別字辨析",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "下列哪一個詞語「有」錯別字？",
      "options": [
          "迫不及待",
          "迫不急待",
          "不約而同",
          "津津有味"
      ],
      "answer": "迫不急待",
      "steps": [
          "正確寫法應為「迫不及待」（急切得等不及）。"
      ]
  },
  {
      "id": "c41",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "錯別字改正",
      "type": "text",
      "inComprehensive": false,
      "prompt": "改正句中的錯別字：「我們必需要準時上學。」（只需填寫正確的 1 個字）",
      "answers": [
          "須"
      ],
      "placeholder": "輸入正確的字",
      "steps": [
          "「必須」表示一定要，不可寫作「必需」。"
      ]
  },
  {
      "id": "c42",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "錯別字改正",
      "type": "text",
      "inComprehensive": false,
      "prompt": "改正句中的錯別字：「這本書的內容十分豐冨。」（只需填寫正確的 1 個字）",
      "answers": [
          "富"
      ],
      "placeholder": "輸入正確的字",
      "steps": [
          "「豐富」的「富」是寶蓋頭（宀），不是「冨」。"
      ]
  },
  {
      "id": "c43",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "錯別字改正",
      "type": "text",
      "inComprehensive": false,
      "prompt": "改正句中的錯別字：「哥哥在運動會上獲得冠車。」（只需填寫正確的 1 個字）",
      "answers": [
          "軍"
      ],
      "placeholder": "輸入正確的字",
      "steps": [
          "「冠軍」的「軍」是禿寶蓋（冖），不是「車」。"
      ]
  },
  {
      "id": "c44",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "錯別字改正",
      "type": "text",
      "inComprehensive": false,
      "prompt": "改正句中的錯別字：「媽媽買了一斤新蘚的蘋果。」（只需填寫正確的 1 個字）",
      "answers": [
          "鮮"
      ],
      "placeholder": "輸入正確的字",
      "steps": [
          "「新鮮」的「鮮」左邊是「魚」，右邊是「羊」。"
      ]
  },
  {
      "id": "c45",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "錯別字改正",
      "type": "text",
      "inComprehensive": false,
      "prompt": "改正句中的錯別字：「這道謎語真有取，大家猜了很久。」（只需填寫正確的 1 個字）",
      "answers": [
          "趣"
      ],
      "placeholder": "輸入正確的字",
      "steps": [
          "「有趣」的「趣」是「走」字部，表示趣味。"
      ]
  },
  {
      "id": "c46",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "部首認識",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「晴朗」的「晴」字，它的部首是什麼？",
      "options": [
          "日",
          "青",
          "月",
          "目"
      ],
      "answer": "日",
      "steps": [
          "「晴」與太陽、天氣有關，部首是「日」部。"
      ]
  },
  {
      "id": "c47",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "部首認識",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「海洋」的「洋」字，它的部首是什麼？",
      "options": [
          "羊",
          "水",
          "口",
          "土"
      ],
      "answer": "水",
      "steps": [
          "「洋」左邊是三點水（氵），部首是「水」部。"
      ]
  },
  {
      "id": "c48",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "部首認識",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「草地」的「草」字，它的部首是什麼？",
      "options": [
          "早",
          "十",
          "艸",
          "木"
      ],
      "answer": "艸",
      "steps": [
          "「草」上方是草字頭（艹），屬於「艸」部。"
      ]
  },
  {
      "id": "c49",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "部首認識",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「寫信」的「信」字，它的部首是什麼？",
      "options": [
          "言",
          "人",
          "口",
          "心"
      ],
      "answer": "人",
      "steps": [
          "「信」左邊是單人旁（亻），部首是「人」部。"
      ]
  },
  {
      "id": "c50",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "部首認識",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「思考」的「思」字，它的部首是什麼？",
      "options": [
          "田",
          "心",
          "口",
          "十"
      ],
      "answer": "心",
      "steps": [
          "「思」與心理活動有關，部首是「心」部。"
      ]
  },
  {
      "id": "c51",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "量詞運用",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "選出最適合的量詞：「客廳裏掛著一＿＿＿精緻的時鐘。」",
      "options": [
          "個",
          "條",
          "張",
          "陣"
      ],
      "answer": "個",
      "steps": [
          "時鐘常用量詞「個」或「座」，選項中「個」最適合。"
      ]
  },
  {
      "id": "c52",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "量詞運用",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "選出最適合的量詞：「校園裏有一＿＿＿高大的木棉樹。」",
      "options": [
          "棵",
          "顆",
          "朵",
          "支"
      ],
      "answer": "棵",
      "steps": [
          "植物、樹木用量詞「棵」；「顆」用於小圓形物體（如一顆珍珠）。"
      ]
  },
  {
      "id": "c53",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "量詞運用",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "選出最適合的量詞：「天空出現了一＿＿＿七彩的彩虹。」",
      "options": [
          "條",
          "道",
          "面",
          "隻"
      ],
      "answer": "道",
      "steps": [
          "形容彩虹、閃電、光線等常用量詞「道」（一道彩虹）。"
      ]
  },
  {
      "id": "c54",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "量詞運用",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "選出最適合的量詞：「書桌上放著一＿＿＿新買的字典。」",
      "options": [
          "本",
          "張",
          "支",
          "雙"
      ],
      "answer": "本",
      "steps": [
          "書本、字典用量詞「本」或「冊」。"
      ]
  },
  {
      "id": "c55",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "量詞運用",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "選出最適合的量詞：「池塘裏游來了一＿＿＿小鴨子。」",
      "options": [
          "群",
          "陣",
          "座",
          "輛"
      ],
      "answer": "群",
      "steps": [
          "多隻聚在一起的動物用量詞「群」（一群小鴨子）。"
      ]
  },
  {
      "id": "c56",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "近義／反義詞",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「勇敢」的反義詞是什麼？",
      "options": [
          "堅強",
          "膽小",
          "誠實",
          "大方"
      ],
      "answer": "膽小",
      "steps": [
          "「勇敢」指不怕危險；相反是「膽小／怯懦」。"
      ]
  },
  {
      "id": "c57",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "近義／反義詞",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「整潔」的反義詞是什麼？",
      "options": [
          "乾淨",
          "凌亂",
          "美麗",
          "安靜"
      ],
      "answer": "凌亂",
      "steps": [
          "「整潔」指整齊清潔；相反是「凌亂／骯髒」。"
      ]
  },
  {
      "id": "c58",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "近義／反義詞",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「著名」的近義詞是什麼？",
      "options": [
          "普通",
          "出名",
          "特別",
          "神秘"
      ],
      "answer": "出名",
      "steps": [
          "「著名」和「出名／聞名」意思相近。"
      ]
  },
  {
      "id": "c59",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "近義／反義詞",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「立刻」的近義詞是什麼？",
      "options": [
          "慢慢",
          "馬上",
          "將來",
          "剛才"
      ],
      "answer": "馬上",
      "steps": [
          "「立刻」和「馬上／立即」都表示時間很短、即時發生。"
      ]
  },
  {
      "id": "c60",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "近義／反義詞",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「珍惜」的反義詞是什麼？",
      "options": [
          "愛護",
          "浪費",
          "重視",
          "保留"
      ],
      "answer": "浪費",
      "steps": [
          "「珍惜」指愛惜重視；相反是隨意「浪費／糟蹋」。"
      ]
  },
  {
      "id": "c61",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "成語故事",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "《畫蛇添足》這個成語比喻什麼？",
      "options": [
          "畫畫技巧很高超",
          "做多餘的事反而弄巧成拙",
          "蛇跑得像長了腳一樣快",
          "做人要互相幫助"
      ],
      "answer": "做多餘的事反而弄巧成拙",
      "steps": [
          "蛇本來沒有腳，硬加上腳反而輸掉比賽，比喻多此一舉。"
      ]
  },
  {
      "id": "c62",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "成語故事",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "《井底之蛙》比喻怎樣的人？",
      "options": [
          "很會游泳的人",
          "見識淺薄、自以為是的人",
          "住在鄉下的人",
          "勇敢探索世界的人"
      ],
      "answer": "見識淺薄、自以為是的人",
      "steps": [
          "井底的青蛙只看見井口那麼大的天空，比喻眼界狹窄、見識短淺的人。"
      ]
  },
  {
      "id": "c63",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "成語故事",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "《亡羊補牢》告訴我們什麼道理？",
      "options": [
          "羊不見了就不要再找",
          "出了錯只要及時補救，還不算晚",
          "一定要養很多隻羊",
          "不要把羊放進羊圈"
      ],
      "answer": "出了錯只要及時補救，還不算晚",
      "steps": [
          "「亡」是丟失，「牢」是羊圈；發現漏洞後及時修補，可避免更大損失。"
      ]
  },
  {
      "id": "c64",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "成語故事",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「同學們＿＿＿地聽老師講故事，連下課鈴聲也沒有聽見。」橫線上應填哪個成語？",
      "options": [
          "三心兩意",
          "專心致志",
          "東張西望",
          "垂頭喪氣"
      ],
      "answer": "專心致志",
      "steps": [
          "「專心致志」形容非常專心，把心思全放在一件事上。"
      ]
  },
  {
      "id": "c65",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "多音字辨析",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "下列哪個詞語中的「行」字，讀音與「銀行」的「行」相同？（粵語：hong4／普通話：háng）",
      "options": [
          "步行",
          "行動",
          "行業",
          "旅行"
      ],
      "answer": "行業",
      "steps": [
          "「銀行」、「行業」中的「行」讀作 hong4（háng）；「步行」、「行動」、「旅行」讀作 hang4（xíng）。"
      ]
  },
  {
      "id": "c66",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "多音字辨析",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "下列哪個詞語中的「長」字，讀音與「長大」的「長」相同？（粵語：zoeng2／普通話：zhǎng）",
      "options": [
          "長短",
          "長江",
          "班長",
          "長處"
      ],
      "answer": "班長",
      "steps": [
          "「長大」、「班長」中的「長」表示成長或領導者（zoeng2 / zhǎng）。"
      ]
  },
  {
      "id": "c67",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "量詞填充",
      "type": "text",
      "inComprehensive": false,
      "prompt": "在橫線上填上合適的量詞：「一＿＿＿大象正在河邊喝水。」（只需填寫 1 個字）",
      "answers": [
          "頭",
          "隻"
      ],
      "placeholder": "輸入量詞",
      "steps": [
          "大象、牛、獅子等較大型動物常用「頭」或「隻」。"
      ]
  },
  {
      "id": "c68",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "量詞填充",
      "type": "text",
      "inComprehensive": false,
      "prompt": "在橫線上填上合適的量詞：「媽媽給我買了一＿＿＿新運動鞋。」（只需填寫 1 個字）",
      "answers": [
          "雙",
          "對"
      ],
      "placeholder": "輸入量詞",
      "steps": [
          "成對穿的鞋、襪、手套常用量詞「雙」或「對」。"
      ]
  },
  {
      "id": "c69",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "標點符號",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "書名《西遊記》應該用什麼標點符號標示？",
      "options": [
          "引號「」",
          "括號（）",
          "書名號《》",
          "頓號、"
      ],
      "answer": "書名號《》",
      "steps": [
          "書籍、文章、報刊、電影的名稱都要用書名號《》標示。"
      ]
  },
  {
      "id": "c70",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "標點符號",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「今天的景色真是太美了□」句末「□」應填上什麼標點符號？",
      "options": [
          "？",
          "！",
          "、",
          "："
      ],
      "answer": "！",
      "steps": [
          "這是一句表達讚歎情感的感嘆句，句末應用感嘆號「！」。"
      ]
  },
  {
      "id": "c71",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "標點符號",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「文具店裏有鉛筆□橡皮擦□直尺和間尺。」句中「□」應填什麼？",
      "options": [
          "，",
          "、",
          "。",
          "；"
      ],
      "answer": "、",
      "steps": [
          "並列詞語之間要用頓號「、」隔開。"
      ]
  },
  {
      "id": "c72",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "標點符號",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "下列哪一句的引號使用正確？",
      "options": [
          "老師說：「明天要去旅行。」",
          "老師說「：明天要去旅行」。",
          "老師說：「明天要去旅行」。",
          "老師說，明天要去旅行：「」"
      ],
      "answer": "老師說：「明天要去旅行。」",
      "steps": [
          "完整引述別人說話，句末句號「。」應放在引號「」裏面。"
      ]
  },
  {
      "id": "c73",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "標點符號",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「請問這裏是圖書館嗎□」句末「□」應填什麼標點符號？",
      "options": [
          "。",
          "！",
          "？",
          "、"
      ],
      "answer": "？",
      "steps": [
          "「……嗎」是疑問句，句末應用問號「？」。"
      ]
  },
  {
      "id": "c74",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "關聯詞運用",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「＿＿＿明天下大雨，我們＿＿＿取消郊遊活動。」",
      "options": [
          "因為……所以……",
          "如果……就……",
          "雖然……但是……",
          "不但……而且……"
      ],
      "answer": "如果……就……",
      "steps": [
          "前半句提出假設情況「明天下大雨」，後半句是結果，屬假設關係。"
      ]
  },
  {
      "id": "c75",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "關聯詞運用",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「＿＿＿堅持每天練習寫字，字體＿＿＿會越來越工整。」",
      "options": [
          "只要……就……",
          "雖然……但是……",
          "因為……所以……",
          "不是……而是……"
      ],
      "answer": "只要……就……",
      "steps": [
          "「堅持練習」是條件，「字體工整」是結果，屬條件關係「只要……就……」。"
      ]
  },
  {
      "id": "c76",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "關聯詞運用",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「這個書包＿＿＿輕便，＿＿＿非常耐用。」",
      "options": [
          "雖然……但是……",
          "既……又……",
          "因為……所以……",
          "如果……就……"
      ],
      "answer": "既……又……",
      "steps": [
          "「輕便」與「耐用」是同時具備的兩個優點，屬並列關係「既……又……」。"
      ]
  },
  {
      "id": "c77",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "關聯詞運用",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「這件毛衣不是媽媽買的，＿＿＿阿姨親手織的。」",
      "options": [
          "而且",
          "所以",
          "而是",
          "但是"
      ],
      "answer": "而是",
      "steps": [
          "「不是……而是……」表示否定前者、肯定後者。"
      ]
  },
  {
      "id": "c78",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "關聯詞運用",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「＿＿＿風浪很大，漁民＿＿＿勇敢地出海捕魚。」",
      "options": [
          "雖然……但是……",
          "因為……所以……",
          "只要……就……",
          "如果……就……"
      ],
      "answer": "雖然……但是……",
      "steps": [
          "前後句意思轉折，應使用「雖然……但是……」。"
      ]
  },
  {
      "id": "c79",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "修辭手法",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「彎彎的月亮好像一隻小船掛在夜空。」這句運用了什麼修辭手法？",
      "options": [
          "擬人",
          "比喻",
          "排比",
          "誇張"
      ],
      "answer": "比喻",
      "steps": [
          "用「好像」把「月亮」比作「小船」，是「比喻」（明喻）。"
      ]
  },
  {
      "id": "c80",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "修辭手法",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「小鳥在樹枝上快樂地唱著早安歌。」這句運用了什麼修辭手法？",
      "options": [
          "比喻",
          "擬人",
          "設問",
          "反問"
      ],
      "answer": "擬人",
      "steps": [
          "把小鳥寫成會「快樂地唱早安歌」，賦予人的行為，是「擬人」。"
      ]
  },
  {
      "id": "c81",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "修辭手法",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「公園裏的花兒真多，有紅的，有黃的，有白的，有紫的。」這句運用了什麼修辭手法？",
      "options": [
          "比喻",
          "擬人",
          "排比",
          "誇張"
      ],
      "answer": "排比",
      "steps": [
          "連續使用三個以上結構相同（有……的）句式，增強氣勢，是「排比」。"
      ]
  },
  {
      "id": "c82",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "修辭手法",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「天上的白雲彷彿一團團軟綿綿的棉花糖。」這句運用了什麼修辭手法？",
      "options": [
          "擬人",
          "比喻",
          "反問",
          "排比"
      ],
      "answer": "比喻",
      "steps": [
          "用「彷彿」把「白雲」比作「棉花糖」，是「比喻」。"
      ]
  },
  {
      "id": "c83",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "修辭手法",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「微風輕輕地撫摸著我的臉龐。」這句運用了什麼修辭手法？",
      "options": [
          "比喻",
          "擬人",
          "排比",
          "設問"
      ],
      "answer": "擬人",
      "steps": [
          "「撫摸」是人的動作，把微風寫成會撫摸臉龐，是「擬人」。"
      ]
  },
  {
      "id": "c84",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "修辭手法",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「浪費食物不是不對的嗎？」這句運用了什麼修辭手法？",
      "options": [
          "比喻",
          "擬人",
          "反問",
          "排比"
      ],
      "answer": "反問",
      "steps": [
          "用疑問句式表達肯定的意思（浪費食物是不對的），問而無須回答，是「反問」。"
      ]
  },
  {
      "id": "c85",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "擴寫句子",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "把「小狗睡覺。」擴寫成最生動具體的句子：",
      "options": [
          "小狗睡覺了。",
          "懶洋洋的小狗在溫暖的太陽底下呼呼大睡。",
          "小狗在睡。",
          "太陽下的小狗。"
      ],
      "answer": "懶洋洋的小狗在溫暖的太陽底下呼呼大睡。",
      "steps": [
          "加入了形容詞（懶洋洋）、地點（在溫暖的太陽底下）和情態（呼呼大睡）。"
      ]
  },
  {
      "id": "c86",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "擴寫句子",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "把「同學們打掃課室。」擴寫成更具體的句子，哪句最恰當？",
      "options": [
          "同學們打掃。",
          "放學後，熱心的同學們分工合作地打掃整潔的課室。",
          "課室被同學們打掃。",
          "同學們打掃課室和操場。"
      ],
      "answer": "放學後，熱心的同學們分工合作地打掃整潔的課室。",
      "steps": [
          "加入了時間（放學後）、人物特點（熱心）和動作方式（分工合作地）。"
      ]
  },
  {
      "id": "c87",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "病句修改",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "下列哪一個句子「沒有」語病（最通順合理）？",
      "options": [
          "我昨天看了一場非常有趣的電影。",
          "我昨天看了一隻非常有趣的電影。",
          "電影被我昨天非常有趣地看了。",
          "我非常有趣昨天看了一場電影。"
      ],
      "answer": "我昨天看了一場非常有趣的電影。",
      "steps": [
          "電影的量詞應用「場」或「部」，語序「時間＋主語＋動詞＋賓語」最通順。"
      ]
  },
  {
      "id": "c88",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "病句修改",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "找出有語病的句子：「這件事令我感到非常很開心。」應怎樣修改？",
      "options": [
          "刪去「非常」或「很」其中一個",
          "把「感到」改為「看見」",
          "把「開心」改為「高興」",
          "不需要修改"
      ],
      "answer": "刪去「非常」或「很」其中一個",
      "steps": [
          "「非常」和「很」意思重複，只能保留其中一個。"
      ]
  },
  {
      "id": "c89",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "病句修改",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "下列哪一句最通順？",
      "options": [
          "操場上飄揚著鮮豔的紅旗。",
          "鮮豔的操場上飄揚著紅旗。",
          "紅旗飄揚在鮮豔的操場上。",
          "操場上鮮豔的紅旗在游泳。"
      ],
      "answer": "操場上飄揚著鮮豔的紅旗。",
      "steps": [
          "「鮮豔」應該用來形容「紅旗」，而不是形容「操場」。"
      ]
  },
  {
      "id": "c90",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "句式轉換",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "把「妹妹吃完了桌上的蘋果。」改寫成「把」字句：",
      "options": [
          "桌上的蘋果把妹妹吃完了。",
          "妹妹把桌上的蘋果吃完了。",
          "妹妹吃完把桌上的蘋果了。",
          "把妹妹桌上的蘋果吃完了。"
      ],
      "answer": "妹妹把桌上的蘋果吃完了。",
      "steps": [
          "「把」字句結構：主語（妹妹）＋ 把 ＋ 賓語（桌上的蘋果）＋ 動作（吃完了）。"
      ]
  },
  {
      "id": "c91",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "句式轉換",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "把「大風吹倒了路旁的小樹。」改寫成「被」字句：",
      "options": [
          "路旁的小樹被大風吹倒了。",
          "大風被路旁的小樹吹倒了。",
          "被大風吹倒了路旁的小樹。",
          "路旁的小樹把大風吹倒了。"
      ],
      "answer": "路旁的小樹被大風吹倒了。",
      "steps": [
          "「被」字句結構：受事者（路旁的小樹）＋ 被 ＋ 施事者（大風）＋ 動作（吹倒了）。"
      ]
  },
  {
      "id": "c92",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "標點符號",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「我的興趣很廣泛□包括畫畫□游泳和彈鋼琴。」句中兩個「□」應分別填什麼？",
      "options": [
          "， / 、",
          "： / 、",
          "。 / ，",
          "、 / ，"
      ],
      "answer": "， / 、",
      "steps": [
          "「我的興趣很廣泛」後用逗號「，」；「畫畫」與「游泳」是並列詞語，用頓號「、」。"
      ]
  },
  {
      "id": "c93",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "關聯詞運用",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「＿＿＿天氣多麼寒冷，清潔工人＿＿＿準時出來工作。」",
      "options": [
          "無論……都……",
          "因為……所以……",
          "如果……就……",
          "不但……而且……"
      ],
      "answer": "無論……都……",
      "steps": [
          "表示在任何條件下結果都不變，應用「無論……都……」。"
      ]
  },
  {
      "id": "c94",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "規範書面語",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "把粵語口語「我返到屋企喇！」改寫成規範書面語，哪句最恰當？",
      "options": [
          "我回到家裏了！",
          "我返去屋企了！",
          "我回去屋企啦！",
          "我到了屋子了！"
      ],
      "answer": "我回到家裏了！",
      "steps": [
          "「返到」書面語是「回到」；「屋企」是「家裏」；「喇」是「了」。"
      ]
  },
  {
      "id": "c95",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "規範書面語",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "下列哪個詞語屬於規範書面語？",
      "options": [
          "傾計",
          "聊天",
          "睇戲",
          "行街"
      ],
      "answer": "聊天",
      "steps": [
          "「傾計」書面語是「聊天／談話」，「睇戲」是「看電影」，「行街」是「逛街」。"
      ]
  },
  {
      "id": "c96",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "規範書面語",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「出面落緊大雨，記得拎遮呀！」改寫成規範書面語：",
      "options": [
          "外面正在下大雨，記得帶雨傘啊！",
          "出面落緊大雨，記得帶傘啊！",
          "外面正在落大雨，記得拿遮啊！",
          "外面下雨了，記得拎遮！"
      ],
      "answer": "外面正在下大雨，記得帶雨傘啊！",
      "steps": [
          "「出面」→「外面」、「落緊」→「正在下」、「拎遮」→「帶雨傘」。"
      ]
  },
  {
      "id": "c97",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "規範書面語",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「我好鍾意食媽媽煮嘅飯。」改寫成規範書面語：",
      "options": [
          "我很喜歡吃媽媽煮的飯菜。",
          "我好喜歡食媽媽煮的飯。",
          "我很鍾意吃媽媽做的飯。",
          "我喜歡食媽媽煮嘅飯。"
      ],
      "answer": "我很喜歡吃媽媽煮的飯菜。",
      "steps": [
          "「好鍾意」→「很喜歡」、「食」→「吃」、「嘅」→「的」。"
      ]
  },
  {
      "id": "c98",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "規範書面語",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「唔該借問聲，洗手間喺邊度呀？」改寫成規範書面語：",
      "options": [
          "請問，洗手間在哪裏？",
          "唔該，洗手間在邊度？",
          "借問聲，洗手間在何處呀？",
          "請問，洗手間喺哪裏？"
      ],
      "answer": "請問，洗手間在哪裏？",
      "steps": [
          "「唔該借問聲」→「請問」、「喺邊度」→「在哪裏」。"
      ]
  },
  {
      "id": "c99",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "規範書面語",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「呢條問題好容易，我一眼就睇明。」改寫成規範書面語：",
      "options": [
          "這道題目很容易，我一看就明白了。",
          "呢條問題很容易，我一眼就看明。",
          "這條問題好容易，我一看就睇明。",
          "這道問題好簡單，我一眼就明。"
      ],
      "answer": "這道題目很容易，我一看就明白了。",
      "steps": [
          "「呢條」→「這道」、「好」→「很」、「睇明」→「看明白」。"
      ]
  },
  {
      "id": "c100",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "重組句子",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "重組句子：「每天／勤勞的／在／農夫／田裏／耕作」",
      "options": [
          "勤勞的農夫每天在田裏耕作。",
          "農夫在田裏每天勤勞的耕作。",
          "每天田裏勤勞的農夫在耕作。",
          "在田裏勤勞的農夫每天耕作。"
      ],
      "answer": "勤勞的農夫每天在田裏耕作。",
      "steps": [
          "主語（勤勞的農夫）＋ 時間（每天）＋ 地點（在田裏）＋ 動作（耕作）。"
      ]
  },
  {
      "id": "c101",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "重組句子",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "重組句子：「圖書館／安靜地／同學們／在／看書／裏」",
      "options": [
          "同學們在圖書館裏安靜地看書。",
          "在圖書館裏看書安靜地同學們。",
          "同學們安靜地看書在圖書館裏。",
          "圖書館裏同學們在安靜地看書。"
      ],
      "answer": "同學們在圖書館裏安靜地看書。",
      "steps": [
          "主語（同學們）＋ 地點（在圖書館裏）＋ 情態（安靜地）＋ 動作（看書）。"
      ]
  },
  {
      "id": "c102",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "重組句子",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "重組句子：「送給／一張／我／媽媽／親手／生日卡／畫了」",
      "options": [
          "我親手畫了一張生日卡送給媽媽。",
          "媽媽送給我一張生日卡親手畫了。",
          "我送給媽媽親手畫了一張生日卡。",
          "親手畫了一張生日卡我送給媽媽。"
      ],
      "answer": "我親手畫了一張生日卡送給媽媽。",
      "steps": [
          "先畫生日卡，再送給媽媽，符合事情發生的先後順序。"
      ]
  },
  {
      "id": "c103",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "重組句子",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "重組句子：「海面上／慢慢地／太陽／從／升起來」",
      "options": [
          "太陽從海面上慢慢地升起來。",
          "海面上從太陽慢慢地升起來。",
          "太陽慢慢地升起來從海面上。",
          "慢慢地從海面上太陽升起來。"
      ],
      "answer": "太陽從海面上慢慢地升起來。",
      "steps": [
          "主語（太陽）＋ 處所（從海面上）＋ 情態（慢慢地）＋ 動詞（升起來）。"
      ]
  },
  {
      "id": "c104",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "重組句子",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "重組句子：「一隻／草地上／可愛的／正在／小兔／跳來跳去／在」",
      "options": [
          "一隻可愛的小兔正在草地上跳來跳去。",
          "草地上在跳來跳去一隻可愛的小兔。",
          "一隻可愛的小兔跳來跳去正在草地上。",
          "正在草地上跳來跳去一隻可愛的小兔。"
      ],
      "answer": "一隻可愛的小兔正在草地上跳來跳去。",
      "steps": [
          "主語（一隻可愛的小兔）＋ 正在 ＋ 地點（草地上）＋ 動作（跳來跳去）。"
      ]
  },
  {
      "id": "c105",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "排句成段",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "排句成段：\n(1) 接著，我刷牙洗臉，換上整齊的校服。\n(2) 每天早上，鬧鐘一響，我便立刻起床。\n(3) 最後，我背起書包，高高興興地上學去。\n(4) 然後，我坐在餐桌旁吃媽媽準備的早餐。",
      "options": [
          "(2) → (1) → (4) → (3)",
          "(1) → (2) → (4) → (3)",
          "(2) → (4) → (1) → (3)",
          "(2) → (1) → (3) → (4)"
      ],
      "answer": "(2) → (1) → (4) → (3)",
      "steps": [
          "按時間順序：起床(2) → 刷牙換校服(1) → 吃早餐(4) → 上學(3)。"
      ]
  },
  {
      "id": "c106",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "排句成段",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "排句成段：\n(1) 過了幾天，種子發芽了，長出兩片嫩綠的小葉子。\n(2) 我在花盆裏放進泥土，並種下一顆綠豆。\n(3) 我非常開心，期待它快點長大。\n(4) 之後，我每天都定時給它澆水。",
      "options": [
          "(2) → (4) → (1) → (3)",
          "(2) → (1) → (4) → (3)",
          "(4) → (2) → (1) → (3)",
          "(1) → (2) → (4) → (3)"
      ],
      "answer": "(2) → (4) → (1) → (3)",
      "steps": [
          "播種(2) → 每天澆水(4) → 發芽長葉(1) → 開心期待(3)。"
      ]
  },
  {
      "id": "c107",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "排句成段",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "排句成段：\n(1) 突然，天空烏雲密布，下起傾盆大雨。\n(2) 星期天，爸爸帶我去郊外放風箏。\n(3) 我們只好收起風箏，趕快跑進涼亭避雨。\n(4) 起初天氣晴朗，微風吹得風箏飛得高高的。",
      "options": [
          "(2) → (4) → (1) → (3)",
          "(2) → (1) → (4) → (3)",
          "(4) → (2) → (1) → (3)",
          "(1) → (2) → (4) → (3)"
      ],
      "answer": "(2) → (4) → (1) → (3)",
      "steps": [
          "交代時間地點(2) → 起初晴朗(4) → 突然下雨(1) → 收風箏避雨(3)。"
      ]
  },
  {
      "id": "c108",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "排句成段",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "排句成段：\n(1) 他急忙跑上前，扶起那位跌倒的老伯伯。\n(2) 老伯伯站起來後，連聲向志明道謝。\n(3) 放學回家的路上，志明看見一位老伯伯不小心滑倒了。\n(4) 志明笑著說：「不用客氣，這是我應該做的。」",
      "options": [
          "(3) → (1) → (2) → (4)",
          "(1) → (3) → (2) → (4)",
          "(3) → (2) → (1) → (4)",
          "(3) → (1) → (4) → (2)"
      ],
      "answer": "(3) → (1) → (2) → (4)",
      "steps": [
          "看見滑倒(3) → 跑上前扶起(1) → 道謝(2) → 回應不用客氣(4)。"
      ]
  },
  {
      "id": "c109",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "段意理解",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "概括段意：「長頸鹿有著長長的脖子，這讓牠能輕鬆吃到高樹上的嫩葉；牠的腿也很修長，奔跑起來速度很快，能躲避獅子的追捕。」",
      "options": [
          "介紹長頸鹿長脖子和長腿的功用。",
          "說明獅子為什麼喜歡追捕長頸鹿。",
          "介紹高樹上的嫩葉有多美味。",
          "比較長頸鹿和獅子的身高。"
      ],
      "answer": "介紹長頸鹿長脖子和長腿的功用。",
      "steps": [
          "全段分別說明長頸鹿「長脖子」幫助吃樹葉，「長腿」幫助奔跑逃生。"
      ]
  },
  {
      "id": "c110",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "段意理解",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "概括段意：「水是生命之源。人類每天需要喝水來維持身體健康；農夫需要水來灌溉農作物；工廠也需要水來清洗和冷卻機器。」",
      "options": [
          "水在日常生活、農業和工業上都非常重要。",
          "只有農夫才需要大量的水。",
          "工廠會污染乾淨的食水。",
          "人類每天要喝八杯水。"
      ],
      "answer": "水在日常生活、農業和工業上都非常重要。",
      "steps": [
          "首句「水是生命之源」是中心句，後文舉例說明水在不同領域的重要用途。"
      ]
  },
  {
      "id": "c111",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "段意理解",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "概括段意：「小螞蟻雖然體型很小，但牠們非常團結。當發現一塊大麵包碎時，一隻螞蟻搬不動，就會找來同伴一起齊心協力把它搬回洞穴。」",
      "options": [
          "讚揚小螞蟻體型雖小卻懂得團結合作。",
          "介紹小螞蟻最喜歡吃麵包碎。",
          "說明麵包碎比螞蟻重很多。",
          "指出螞蟻洞穴在泥土裏面。"
      ],
      "answer": "讚揚小螞蟻體型雖小卻懂得團結合作。",
      "steps": [
          "通過「搬麵包碎」的例子，突出小螞蟻「團結合作」的精神。"
      ]
  },
  {
      "id": "c112",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "段意理解",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "概括段意：「踏入圖書館，大家都會自覺把腳步放輕，說話也壓低聲音，生怕打擾到正在專心閱讀的同學。」",
      "options": [
          "圖書館裏的讀者都能遵守安靜的規則。",
          "圖書館裏有很多有趣的書本。",
          "圖書館的地板很滑，走路要小心。",
          "同學們在圖書館裏大聲聊天。"
      ],
      "answer": "圖書館裏的讀者都能遵守安靜的規則。",
      "steps": [
          "「放輕腳步」、「壓低聲音」、「生怕打擾別人」都表現出讀者守秩序、保持安靜。"
      ]
  },
  {
      "id": "c113",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "規範書面語",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「今日好熱呀，我成身都係汗。」改寫成規範書面語：",
      "options": [
          "今天很熱啊，我全身都是汗水。",
          "今日好熱啊，我全身都是汗。",
          "今天好熱呀，我成身都係汗。",
          "今天很熱，我半身都是汗。"
      ],
      "answer": "今天很熱啊，我全身都是汗水。",
      "steps": [
          "「今日」→「今天」、「好熱」→「很熱」、「成身」→「全身」。"
      ]
  },
  {
      "id": "c114",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（三）",
      "passageId": "p3",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "以前大熊每次偷吃蜂蜜時，會有什麼下場？",
      "options": [
          "被小蜜蜂追得滿山跑",
          "被小蜜蜂送給一罐蜂蜜",
          "跌進河裏的泥地",
          "和小蜜蜂一起跳舞"
      ],
      "answer": "被小蜜蜂追得滿山跑",
      "steps": [
          "第 1 段寫道：「結果每次都被蜜蜂追得滿山跑。」"
      ]
  },
  {
      "id": "c115",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（三）",
      "passageId": "p3",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "為什麼小蜜蜂的蜂巢會掉到泥地裏？",
      "options": [
          "因為大熊把它推倒了",
          "因為被暴風雨吹落了",
          "因為樹枝太細折斷了",
          "因為蜂蜜太重了"
      ],
      "answer": "因為被暴風雨吹落了",
      "steps": [
          "第 2 段清楚指出：「暴風雨把蜜蜂的蜂巢吹落到河邊的泥地裏。」"
      ]
  },
  {
      "id": "c116",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（三）",
      "passageId": "p3",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "第 2 段中的「小心翼翼」是什麼意思？",
      "options": [
          "非常粗心大意",
          "非常謹慎小心，生怕弄壞",
          "動作非常迅速",
          "感到十分害怕"
      ],
      "answer": "非常謹慎小心，生怕弄壞",
      "steps": [
          "大熊怕弄壞蜂巢，所以動作非常輕柔謹慎，這就是「小心翼翼」。"
      ]
  },
  {
      "id": "c117",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（三）",
      "passageId": "p3",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "大熊幫助小蜜蜂後，小蜜蜂怎樣報答他？",
      "options": [
          "每天送他一小罐香甜的蜂蜜",
          "幫他尋找樹上的果實",
          "送給他一個新蜂巢",
          "每天陪他去河邊游泳"
      ],
      "answer": "每天送他一小罐香甜的蜂蜜",
      "steps": [
          "第 3 段寫道：「從此每天都會送給他一小罐香甜的蜂蜜」。"
      ]
  },
  {
      "id": "c118",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（三）",
      "passageId": "p3",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "《小蜜蜂與大熊》這個故事想告訴我們什麼道理？",
      "options": [
          "蜂蜜是一種很美味的食物",
          "互相幫助與懂得感恩能建立真誠的友誼",
          "下雨天不要在森林裏散步",
          "大熊的力氣比蜜蜂大很多"
      ],
      "answer": "互相幫助與懂得感恩能建立真誠的友誼",
      "steps": [
          "大熊主動幫忙，蜜蜂懂得感恩分享，雙方因此從敵對變成好朋友。"
      ]
  },
  {
      "id": "c119",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（四）",
      "passageId": "p4",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "根據第 2 段，下列哪種做法容易令眼睛疲勞和近視？",
      "options": [
          "遠眺綠色植物",
          "在光線不足的地方看書",
          "遵守「三個一」原則",
          "每閱讀三十分鐘休息一次"
      ],
      "answer": "在光線不足的地方看書",
      "steps": [
          "第 2 段提到在光線不足處看書或長時間近距離看螢幕容易導致眼睛疲勞和近視。"
      ]
  },
  {
      "id": "c120",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（四）",
      "passageId": "p4",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "在「三個一」原則中，「胸離桌邊」應該保持多少距離？",
      "options": [
          "一尺",
          "一拳",
          "一寸",
          "一米"
      ],
      "answer": "一拳",
      "steps": [
          "第 3 段寫明：「眼離書本一尺、胸離桌邊一拳、手離筆尖一寸。」"
      ]
  },
  {
      "id": "c121",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（四）",
      "passageId": "p4",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "文中建議每閱讀三十分鐘，應該做什麼讓眼睛休息？",
      "options": [
          "馬上睡覺",
          "玩手機遊戲",
          "遠眺綠色植物",
          "繼續看下一本書"
      ],
      "answer": "遠眺綠色植物",
      "steps": [
          "第 3 段建議：「每閱讀三十分鐘，就應該遠眺綠色植物，讓眼睛好好休息。」"
      ]
  },
  {
      "id": "c122",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（四）",
      "passageId": "p4",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "第 1 段把眼睛比作「探索世界的重要窗口」，主要是想說明什麼？",
      "options": [
          "眼睛像窗戶一樣可以打開",
          "眼睛對我們認識世界非常重要",
          "每個人的眼睛形狀都像窗口",
          "我們要擦乾淨窗戶"
      ],
      "answer": "眼睛對我們認識世界非常重要",
      "steps": [
          "強調眼睛能讓我們看見風景、閱讀圖書，是非常珍貴的器官。"
      ]
  },
  {
      "id": "c123",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（四）",
      "passageId": "p4",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "這篇文章的主要目的是什麼？",
      "options": [
          "介紹不同顏色的植物",
          "教導我們如何愛護眼睛、保護視力",
          "比較手機和平板電腦的好處",
          "推薦有趣的圖書"
      ],
      "answer": "教導我們如何愛護眼睛、保護視力",
      "steps": [
          "全文圍繞保護眼睛的重要性、壞習慣及正確的護眼方法。"
      ]
  },
  {
      "id": "c124",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（五）",
      "passageId": "p5",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "中秋節是在農曆的哪一天？",
      "options": [
          "正月初一",
          "五月初五",
          "八月十五",
          "九月初九"
      ],
      "answer": "八月十五",
      "steps": [
          "第 1 段開頭寫明：「農曆八月十五是中華民族的傳統節日——中秋節。」"
      ]
  },
  {
      "id": "c125",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（五）",
      "passageId": "p5",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "中秋節又圓又亮的月亮象徵著什麼？",
      "options": [
          "學業進步",
          "一家人團圓美滿",
          "天氣轉涼",
          "身體強壯"
      ],
      "answer": "一家人團圓美滿",
      "steps": [
          "第 1 段寫道：「這一天，月亮又圓又亮，象徵著一家人團圓美滿。」"
      ]
  },
  {
      "id": "c126",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（五）",
      "passageId": "p5",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "文中「我」提著的小兔燈籠是誰製作的？",
      "options": [
          "爸爸",
          "媽媽",
          "爺爺",
          "弟弟"
      ],
      "answer": "爺爺",
      "steps": [
          "第 2 段提到：「我和弟弟提著爺爺親手製作的小兔燈籠」。"
      ]
  },
  {
      "id": "c127",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（五）",
      "passageId": "p5",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "作者一家在公園賞月時，品嚐了哪些食物？",
      "options": [
          "湯圓和茶葉蛋",
          "月餅和柚子",
          "粽子和西瓜",
          "年糕和橙子"
      ],
      "answer": "月餅和柚子",
      "steps": [
          "第 3 段寫道：「一邊品嚐香甜的月餅和清涼的柚子」。"
      ]
  },
  {
      "id": "c128",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（五）",
      "passageId": "p5",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "作者在這個中秋夜有什麼感受？",
      "options": [
          "覺得很無聊",
          "感到溫馨而且十分難忘",
          "覺得天氣太熱了",
          "害怕聽神話故事"
      ],
      "answer": "感到溫馨而且十分難忘",
      "steps": [
          "第 3 段結尾寫道：「這個溫馨的中秋夜令我十分難忘。」"
      ]
  },
  {
      "id": "c129",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（六）",
      "passageId": "p6",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "小水滴原本住在哪裏？",
      "options": [
          "小溪裏",
          "大海裏",
          "藍天上",
          "泥土裏"
      ],
      "answer": "大海裏",
      "steps": [
          "第 1 段開頭寫道：「在大海裏，住著一顆好奇的小水滴。」"
      ]
  },
  {
      "id": "c130",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（六）",
      "passageId": "p6",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "小水滴受到太陽照射後，變成什麼飛上藍天？",
      "options": [
          "白雲",
          "雨點",
          "水蒸氣",
          "冰塊"
      ],
      "answer": "水蒸氣",
      "steps": [
          "第 1 段寫道：「慢慢化作水蒸氣，飛上了藍天。」"
      ]
  },
  {
      "id": "c131",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（六）",
      "passageId": "p6",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "在什麼情況下，雲朵裏的小水滴會變成雨點落回大地？",
      "options": [
          "太陽曬得更熱時",
          "氣溫變冷、雲朵變得沉重時",
          "風吹得很猛烈時",
          "大海水位升高時"
      ],
      "answer": "氣溫變冷、雲朵變得沉重時",
      "steps": [
          "第 2 段寫道：「後來氣溫變冷，雲朵變得沉重起來，小水滴便化作雨點，紛紛落回大地。」"
      ]
  },
  {
      "id": "c132",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（六）",
      "passageId": "p6",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "雨點落回大地後，做了什麼有益的事？",
      "options": [
          "把花草吹倒了",
          "滋潤了乾渴的泥土和花草",
          "把大海的水變少了",
          "把太陽遮住了"
      ],
      "answer": "滋潤了乾渴的泥土和花草",
      "steps": [
          "第 3 段寫道：「雨點滋潤了乾渴的泥土和花草」。"
      ]
  },
  {
      "id": "c133",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（六）",
      "passageId": "p6",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "這篇文章用故事形式介紹了什麼自然現象？",
      "options": [
          "四季的變化",
          "大自然的水循環過程",
          "植物的生長過程",
          "海洋裏的魚類"
      ],
      "answer": "大自然的水循環過程",
      "steps": [
          "文章生動描述了水從大海蒸發成水蒸氣、凝結成雲、降雨再流回大海的循環過程。"
      ]
  },

  // ================= 新增擴充題庫 (c134 - c180，共 47 題) =================
  // --- 字詞與語基 (+13 題：c134 - c146) ---
  {
      "id": "c134",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "錯別字辨析",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "下列哪一個詞語「沒有」錯別字？",
      "options": [
          "名副其實",
          "名附其實",
          "名符其實",
          "明副其實"
      ],
      "answer": "名副其實",
      "steps": [
          "「名副其實」的「副」解作相稱、符合，指名稱或名聲與實際情況相符合。"
      ]
  },
  {
      "id": "c135",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "錯別字辨析",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "下列哪一個句子「沒有」錯別字？",
      "options": [
          "運動會上，健兒們奮力向前奔跑。",
          "媽媽在廚房裏忙錄地準備晚餐。",
          "這座大樓的建策十分宏偉壯觀。",
          "經過一番努歷，我終於學會了踩單車。"
      ],
      "answer": "運動會上，健兒們奮力向前奔跑。",
      "steps": [
          "選項 B：「忙錄」應作「忙碌」；選項 C：「建策」應作「建築」；選項 D：「努歷」應作「努力」。",
          "只有選項 A 完全沒有錯別字。"
      ]
  },
  {
      "id": "c136",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "錯別字辨析",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "下列哪一個詞語「含有」錯別字？",
      "options": [
          "津津有味",
          "異口同聲",
          "興高采烈",
          "自相矛頓"
      ],
      "answer": "自相矛頓",
      "steps": [
          "「自相矛頓」應寫作「自相矛盾」，「盾」指盾牌，與「矛」相對。"
      ]
  },
  {
      "id": "c137",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "錯別字改正",
      "type": "text",
      "inComprehensive": false,
      "prompt": "找出句子中的錯別字，並寫出正確的字：「我們要養成每天早睡早起的好習貫。」（只需填寫正確的 1 個字）",
      "answers": ["慣"],
      "placeholder": "輸入正確的字",
      "steps": [
          "「習貫」是錯別字，正確寫法是「習慣」（豎心旁「忄」加「貫」）。"
      ]
  },
  {
      "id": "c138",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "錯別字改正",
      "type": "text",
      "inComprehensive": false,
      "prompt": "找出句子中的錯別字，並寫出正確的字：「老師稱讚我的字寫得非常工正。」（只需填寫正確的 1 個字）",
      "answers": ["整"],
      "placeholder": "輸入正確的字",
      "steps": [
          "形容字跡端正整齊，應寫作「工整」，而不是「工正」。"
      ]
  },
  {
      "id": "c139",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "部首認識",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「鐵、銅、銀、鏡」這四個字的共同部首是什麼？",
      "options": [
          "金",
          "木",
          "石",
          "火"
      ],
      "answer": "金",
      "steps": [
          "這四個字左邊都有金字旁「釒」，部首是「金」，古代多與金屬或金屬製品有關。"
      ]
  },
  {
      "id": "c140",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "部首認識",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "下列哪一個字的部首是「目」部？",
      "options": [
          "睜",
          "聞",
          "聽",
          "吹"
      ],
      "answer": "睜",
      "steps": [
          "「睜」指張開眼睛，左邊是「目」部；「聞、聽」是「耳」部，「吹」是「口」部。"
      ]
  },
  {
      "id": "c141",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "量詞運用",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "選出最適合填入橫線上的量詞：「天邊掛著一＿＿＿七彩的彩虹，美極了！」",
      "options": [
          "道",
          "張",
          "顆",
          "隻"
      ],
      "answer": "道",
      "steps": [
          "形容彩虹、光芒或閃電等長條形自然景象，常用量詞「道」（一道彩虹）。"
      ]
  },
  {
      "id": "c142",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "量詞填充",
      "type": "text",
      "inComprehensive": false,
      "prompt": "在橫線上填上合適的量詞：「夜空中，一＿＿＿明燈照亮了寧靜的街道。」（只需填寫 1 個字）",
      "answers": ["盞"],
      "placeholder": "輸入量詞",
      "steps": [
          "形容燈具，規範書面語最常用量詞「盞」（一盞明燈、一盞路燈）。"
      ]
  },
  {
      "id": "c143",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "近義／反義詞",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "下列哪一個詞語是「誠實」的反義詞？",
      "options": [
          "虛偽",
          "老實",
          "真誠",
          "忠厚"
      ],
      "answer": "虛偽",
      "steps": [
          "「誠實」指言行真誠不說謊，反義詞是「虛偽」（或「狡猾」、「撒謊」）；「老實、真誠、忠厚」皆為近義詞。"
      ]
  },
  {
      "id": "c144",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "近義／反義詞",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "下列哪一個詞語與「愛惜」的意思最接近？",
      "options": [
          "珍惜",
          "浪費",
          "厭惡",
          "放棄"
      ],
      "answer": "珍惜",
      "steps": [
          "「愛惜」和「珍惜」都表示十分重視、捨不得浪費或損壞。"
      ]
  },
  {
      "id": "c145",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "成語運用",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "選出最適合填入橫線上的成語：「只要大家＿＿＿，再困難的任務也能順利完成。」",
      "options": [
          "齊心協力",
          "孤掌難鳴",
          "各奔東西",
          "手足無措"
      ],
      "answer": "齊心協力",
      "steps": [
          "「齊心協力」指大家思想一致，共同努力合作完成事情，最符合句意。"
      ]
  },
  {
      "id": "c146",
      "strand": "vocab",
      "strandLabel": "字詞與語基",
      "topic": "成語運用",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "選出最適合填入橫線上的成語：「這篇故事的情節十分精彩，我看得＿＿＿，連晚飯都忘了吃。」",
      "options": [
          "津津有味",
          "垂頭喪氣",
          "張冠李戴",
          "對牛彈琴"
      ],
      "answer": "津津有味",
      "steps": [
          "「津津有味」形容吃東西很有味道，或看書、聽故事非常投入、興致勃勃。"
      ]
  },

  // --- 標點與句式 (+12 題：c147 - c158) ---
  {
      "id": "c147",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "標點符號",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "下列哪一句的標點符號運用完全正確？",
      "options": [
          "公園裏有玫瑰、百合、太陽花和鬱金香。",
          "公園裏有玫瑰，百合，太陽花、和鬱金香。",
          "公園裏有玫瑰、百合、太陽花、和鬱金香。",
          "公園裏有玫瑰。百合。太陽花和鬱金香。"
      ],
      "answer": "公園裏有玫瑰、百合、太陽花和鬱金香。",
      "steps": [
          "並列詞語之間應用頓號「、」，但最後兩項之間已有連詞「和」，所以「太陽花」與「和」之間不加頓號。"
      ]
  },
  {
      "id": "c148",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "標點符號",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "下列句子橫線上應填上什麼標點符號？「你明天會去參加學校的朗誦比賽嗎＿＿＿」",
      "options": [
          "？",
          "。",
          "、",
          "："
      ],
      "answer": "？",
      "steps": [
          "句末有疑問語氣詞「嗎」，表示發問，應該用問號「？」。"
      ]
  },
  {
      "id": "c149",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "標點符號",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "下列哪一句正確使用「冒號」和「引號」？",
      "options": [
          "爸爸叮囑我：「過馬路時一定要先看清楚交通燈。」",
          "爸爸叮囑我，「過馬路時一定要先看清楚交通燈。」",
          "爸爸叮囑我：「過馬路時一定要先看清楚交通燈」。",
          "爸爸叮囑我：過馬路時一定要先看清楚交通燈。"
      ],
      "answer": "爸爸叮囑我：「過馬路時一定要先看清楚交通燈。」",
      "steps": [
          "引述完整說話內容前要用冒號「：」，並用引號「「」」包住說話，句號應放在下引號裏面。"
      ]
  },
  {
      "id": "c150",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "關聯詞運用",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "選出最適合的關聯詞：「這雙運動鞋＿＿＿款式美觀，＿＿＿穿起來十分舒適。」",
      "options": [
          "不但……而且……",
          "雖然……但是……",
          "與其……不如……",
          "如果……就……"
      ],
      "answer": "不但……而且……",
      "steps": [
          "前後兩句都在稱讚運動鞋的優點，屬於遞進關係，應使用「不但……而且……」。"
      ]
  },
  {
      "id": "c151",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "關聯詞運用",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "選出最適合的關聯詞：「＿＿＿遇到多大的挫折，我們＿＿＿不應該輕易放棄。」",
      "options": [
          "無論……都……",
          "因為……所以……",
          "既然……就……",
          "不但……而且……"
      ],
      "answer": "無論……都……",
      "steps": [
          "表示在任何條件或情況下結果都不會改變（條件關係），最適合用「無論……都……」。"
      ]
  },
  {
      "id": "c152",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "關聯詞運用",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "選出最適合的關聯詞：「＿＿＿明天早上不下雨，我們＿＿＿去郊野公園野餐。」",
      "options": [
          "如果……就……",
          "雖然……但是……",
          "不是……而是……",
          "即使……也……"
      ],
      "answer": "如果……就……",
      "steps": [
          "「明天早上不下雨」是假設條件，後句是相應的決定，屬於假設關係，用「如果……就……」。"
      ]
  },
  {
      "id": "c153",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "修辭手法",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "句子「清晨的露珠像一顆顆晶瑩剔透的珍珠，在葉片上閃閃發亮。」運用了什麼修辭手法？",
      "options": [
          "比喻",
          "擬人",
          "排比",
          "反問"
      ],
      "answer": "比喻",
      "steps": [
          "句子用喻詞「像」，把「露珠」比作「珍珠」，這是「比喻」（明喻）手法。"
      ]
  },
  {
      "id": "c154",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "修辭手法",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "句子「春風輕輕地撫摸著柳樹的長髮，喚醒了沉睡了一整個冬天的大地。」運用了什麼修辭手法？",
      "options": [
          "擬人",
          "誇張",
          "對偶",
          "反問"
      ],
      "answer": "擬人",
      "steps": [
          "把春風寫成會「撫摸」和「喚醒」，把大地寫成會「沉睡」，賦予自然事物人的動作，是「擬人」手法。"
      ]
  },
  {
      "id": "c155",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "病句修改",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "下列哪一個句子「沒有」語病？",
      "options": [
          "經過大家的努力，課室變得非常整潔。",
          "我把這本故事書看完了全部一整本。",
          "天空上飄著五顏六色的白雲。",
          "他雖然很聰明，所以成績一直很好。"
      ],
      "answer": "經過大家的努力，課室變得非常整潔。",
      "steps": [
          "選項 B 語意重複（「全部」與「一整本」）；選項 C 前後矛盾（白雲不會是五顏六色）；選項 D 關聯詞誤配（「雖然」不能配「所以」）。"
      ]
  },
  {
      "id": "c156",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "病句修改",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "病句「菜市場裏有西瓜、蘋果、香蕉和青菜等水果。」應該怎樣修改？",
      "options": [
          "刪去「和青菜」",
          "把「水果」改成「文具」",
          "刪去「西瓜」",
          "把「菜市場」改成「圖書館」"
      ],
      "answer": "刪去「和青菜」",
      "steps": [
          "「青菜」屬於蔬菜，不屬於「水果」，分類不當，因此應刪去「和青菜」。"
      ]
  },
  {
      "id": "c157",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "句式轉換",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "把句子「溫暖的陽光融化了屋頂上的積雪。」改寫成「把」字句：",
      "options": [
          "溫暖的陽光把屋頂上的積雪融化了。",
          "屋頂上的積雪把溫暖的陽光融化了。",
          "溫暖的陽光被屋頂上的積雪融化了。",
          "屋頂上的積雪融化把溫暖的陽光。"
      ],
      "answer": "溫暖的陽光把屋頂上的積雪融化了。",
      "steps": [
          "「把」字句結構為「施事者＋把＋受事者＋動作」，即「溫暖的陽光＋把＋屋頂上的積雪＋融化了」。"
      ]
  },
  {
      "id": "c158",
      "strand": "grammar",
      "strandLabel": "標點與句式",
      "topic": "句式轉換",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "把反問句「我們難道不應該愛護公共財物嗎？」改寫成意思相同的陳述句：",
      "options": [
          "我們應該愛護公共財物。",
          "我們不應該愛護公共財物。",
          "我們可能要愛護公共財物。",
          "我們不知道要不要愛護公共財物。"
      ],
      "answer": "我們應該愛護公共財物。",
      "steps": [
          "反問句以否定形式表達肯定意思，改為陳述句時刪去「難道不」和「嗎」，並將問號改為句號。"
      ]
  },

  // --- 段落與書面語 (+12 題：c159 - c170) ---
  {
      "id": "c159",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "規範書面語",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "把粵語口語「我唔小心整爛咗隻杯。」改寫成規範書面語：",
      "options": [
          "我不小心打破了杯子。",
          "我不小心整爛了杯子。",
          "我唔小心打破了這隻杯。",
          "我不小心打碎咗杯子。"
      ],
      "answer": "我不小心打破了杯子。",
      "steps": [
          "「唔小心」→「不小心」、「整爛咗」→「打破了／打碎了」、「隻杯」→「杯子」。"
      ]
  },
  {
      "id": "c160",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "規範書面語",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "把粵語口語「琴日落咗好大雨，地下濕晒。」改寫成規範書面語：",
      "options": [
          "昨天下了一場大雨，地面全濕了。",
          "琴日下了一場大雨，地下全濕了。",
          "昨天下了很大雨，地面濕晒。",
          "昨日落咗大雨，地面全濕了。"
      ],
      "answer": "昨天下了一場大雨，地面全濕了。",
      "steps": [
          "「琴日」→「昨天」、「落咗」→「下了」、「地下」→「地面」、「濕晒」→「全濕了」。"
      ]
  },
  {
      "id": "c161",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "規範書面語",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "粵語中的「執拾書包」和「唔該」，在規範書面語中分別可以寫成什麼？",
      "options": [
          "收拾書包；請問／謝謝",
          "拾起書包；對不起",
          "拿起書包；不用客氣",
          "執起書包；再見"
      ],
      "answer": "收拾書包；請問／謝謝",
      "steps": [
          "「執拾」對應書面語「收拾／整理」；「唔該」視乎語境對應「請問」、「勞駕」或「謝謝」。"
      ]
  },
  {
      "id": "c162",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "規範書面語",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "下列哪一句完全符合「規範書面語」？",
      "options": [
          "放學後，我和同學一起到公園踢足球。",
          "放學後，我同同學一齊去公園踢波。",
          "放學後，我和同學一起去公園踢波。",
          "放學後，我同同學一起到公園踢足球。"
      ],
      "answer": "放學後，我和同學一起到公園踢足球。",
      "steps": [
          "粵語口語「同」→「和」、「一齊」→「一起」、「踢波」→「踢足球」。只有選項 A 全句都是規範書面語。"
      ]
  },
  {
      "id": "c163",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "重組句子",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "把下列詞語重組成一句通順的句子：\n「在花叢間 / 勤勞的小蜜蜂 / 採花蜜 / 忙碌地」",
      "options": [
          "勤勞的小蜜蜂在花叢間忙碌地採花蜜。",
          "在花叢間忙碌地勤勞的小蜜蜂採花蜜。",
          "勤勞的小蜜蜂採花蜜在花叢間忙碌地。",
          "忙碌地採花蜜勤勞的小蜜蜂在花叢間。"
      ],
      "answer": "勤勞的小蜜蜂在花叢間忙碌地採花蜜。",
      "steps": [
          "按「誰（勤勞的小蜜蜂）＋在哪裏（在花叢間）＋怎樣（忙碌地）＋做什麼（採花蜜）」排列。"
      ]
  },
  {
      "id": "c164",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "重組句子",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "把下列詞語重組成一句通順的句子：\n「把房間 / 星期六上午， / 整理得 / 妹妹 / 一塵不染」",
      "options": [
          "星期六上午，妹妹把房間整理得一塵不染。",
          "妹妹星期六上午，把房間一塵不染整理得。",
          "星期六上午，把房間妹妹整理得一塵不染。",
          "把房間整理得一塵不染，星期六上午妹妹。"
      ],
      "answer": "星期六上午，妹妹把房間整理得一塵不染。",
      "steps": [
          "時間放句首（星期六上午，），接著是主語（妹妹）＋把字結構（把房間）＋動詞與補語（整理得一塵不染）。"
      ]
  },
  {
      "id": "c165",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "重組句子",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "把下列詞語重組成一句通順的句子：\n「在海面上 / 潔白的海鷗 / 自由自在地 / 飛翔」",
      "options": [
          "潔白的海鷗在海面上自由自在地飛翔。",
          "在海面上飛翔潔白的海鷗自由自在地。",
          "潔白的海鷗自由自在地飛翔在海面上。",
          "自由自在地在海面上潔白的海鷗飛翔。"
      ],
      "answer": "潔白的海鷗在海面上自由自在地飛翔。",
      "steps": [
          "主語（潔白的海鷗）＋地點（在海面上）＋狀態（自由自在地）＋動作（飛翔）。"
      ]
  },
  {
      "id": "c166",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "排句成段",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "排句成段：\n(1) 接著，我把水果切成小塊，放進大碗裏。\n(2) 今天下午，我想親手為家人製作水果沙律。\n(3) 家人品嚐後，都豎起大拇指稱讚很美味。\n(4) 我先將蘋果、士多啤梨和奇異果洗乾淨。",
      "options": [
          "(2) → (4) → (1) → (3)",
          "(2) → (1) → (4) → (3)",
          "(4) → (2) → (1) → (3)",
          "(2) → (4) → (3) → (1)"
      ],
      "answer": "(2) → (4) → (1) → (3)",
      "steps": [
          "先交代起因(2) → 「先」清洗水果(4) → 「接著」切塊放碗(1) → 最後家人稱讚(3)。"
      ]
  },
  {
      "id": "c167",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "排句成段",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "排句成段：\n(1) 比賽哨聲響起，兩隊隊員便緊緊抓住粗繩，使勁往後拉。\n(2) 最後，我們班憑著齊心協力，終於贏得了冠軍。\n(3) 校運會上，最刺激的項目是班際拔河比賽。\n(4) 場邊的同學們不停揮舞著雙手，大聲為大家加油打氣。",
      "options": [
          "(3) → (1) → (4) → (2)",
          "(1) → (3) → (4) → (2)",
          "(3) → (4) → (1) → (2)",
          "(3) → (1) → (2) → (4)"
      ],
      "answer": "(3) → (1) → (4) → (2)",
      "steps": [
          "總起引入比賽(3) → 哨聲響起開始拉繩(1) → 場邊加油(4) → 最後贏得冠軍(2)。"
      ]
  },
  {
      "id": "c168",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "排句成段",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "排句成段：\n(1) 秋天到了，天氣漸漸轉涼。\n(2) 孩子們喜歡在滿地落葉的小路上奔跑玩耍。\n(3) 微風吹過，金黃和火紅的葉子像蝴蝶般緩緩飄落。\n(4) 公園裏的樹葉紛紛換上了秋裝。",
      "options": [
          "(1) → (4) → (3) → (2)",
          "(1) → (3) → (4) → (2)",
          "(4) → (1) → (3) → (2)",
          "(1) → (4) → (2) → (3)"
      ],
      "answer": "(1) → (4) → (3) → (2)",
      "steps": [
          "交代季節轉涼(1) → 樹葉變色(4) → 風吹落葉(3) → 孩子在落葉路上玩耍(2)。"
      ]
  },
  {
      "id": "c169",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "段意理解",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "概括段意：「駱駝被稱為『沙漠之舟』。牠的駝峰儲存了豐富的脂肪，能在缺乏食物時提供能量；牠的雙層睫毛則能阻擋風沙吹進眼睛，讓牠在沙漠中暢行無阻。」",
      "options": [
          "說明駱駝的身體特徵如何幫助牠適應沙漠環境。",
          "介紹沙漠裏有很多風沙和炎熱的天氣。",
          "解釋駱駝為什麼喜歡吃脂肪。",
          "比較駱駝和船隻的速度。"
      ],
      "answer": "說明駱駝的身體特徵如何幫助牠適應沙漠環境。",
      "steps": [
          "全段分別介紹駝峰和雙層睫毛的功用，說明駱駝如何適應沙漠生活。"
      ]
  },
  {
      "id": "c170",
      "strand": "paragraph",
      "strandLabel": "段落與書面語",
      "topic": "段意理解",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "概括段意：「每天堅持做適量運動好處多多。跑步和游泳可以增強心肺功能，讓我們更有精神上課；多做伸展運動亦有助放鬆肌肉，令身體更靈活健康。」",
      "options": [
          "說明每天做適量運動對身體有多種益處。",
          "比較跑步和游泳哪一項比較好玩。",
          "指出學生不應該在課堂上打瞌睡。",
          "介紹游泳比賽的規則。"
      ],
      "answer": "說明每天做適量運動對身體有多種益處。",
      "steps": [
          "首句「每天堅持做適量運動好處多多」點明中心意思，後文具體列出各種好處。"
      ]
  },

  // --- 閱讀理解 (+10 題：c171 - c180，配合 p7 與 p8) ---
  {
      "id": "c171",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（七）",
      "passageId": "p7",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "作者在什麼時間到學校圖書館當小義工？",
      "options": [
          "每逢星期二和星期四的小息",
          "每逢星期一和星期五的放學後",
          "每天早上的午飯時間",
          "每個星期六的上午"
      ],
      "answer": "每逢星期二和星期四的小息",
      "steps": [
          "第 1 段寫道：「每逢星期二和星期四的小息，我都會準時到圖書館報到」。"
      ]
  },
  {
      "id": "c172",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（七）",
      "passageId": "p7",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "作者一開始整理圖書時有什麼感受？",
      "options": [
          "覺得有點手忙腳亂",
          "覺得非常輕鬆容易",
          "覺得十分無聊",
          "覺得十分生氣"
      ],
      "answer": "覺得有點手忙腳亂",
      "steps": [
          "第 2 段清楚指出：「剛開始時，我看見滿桌還回來的圖書，覺得有點手忙腳亂。」"
      ]
  },
  {
      "id": "c173",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（七）",
      "passageId": "p7",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "圖書館老師教作者根據什麼把圖書放回原位？",
      "options": [
          "書脊上的分類編號",
          "書本封面的顏色",
          "書本的厚薄大小",
          "書本的價錢標籤"
      ],
      "answer": "書脊上的分類編號",
      "steps": [
          "第 2 段提到老師教作者「按照書脊上的分類編號」，把不同類別的圖書放回原位。"
      ]
  },
  {
      "id": "c174",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（七）",
      "passageId": "p7",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "那位一年級的小同學想找什麼類型的書？",
      "options": [
          "介紹恐龍的圖畫書",
          "介紹太空的科學書",
          "介紹童話的故事書",
          "介紹昆蟲的百科全書"
      ],
      "answer": "介紹恐龍的圖畫書",
      "steps": [
          "第 3 段寫道：「原來他想找一本介紹恐龍的圖畫書。」"
      ]
  },
  {
      "id": "c175",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（七）",
      "passageId": "p7",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "文章結尾提到「助人為快樂之本」，作者想表達什麼感受？",
      "options": [
          "幫助別人解決困難能讓自己感到由衷的快樂",
          "整理圖書是一件非常辛苦的工作",
          "只有一年級的同學才需要別人的幫助",
          "看恐龍書是最快樂的事情"
      ],
      "answer": "幫助別人解決困難能讓自己感到由衷的快樂",
      "steps": [
          "作者主動幫一年級小同學找到書並獲得道謝，從中體會到服務他人帶來的快樂與滿足感。"
      ]
  },
  {
      "id": "c176",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（八）",
      "passageId": "p8",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "根據文章第 1 段，珊瑚礁其實是由什麼建造而成的？",
      "options": [
          "微小的海洋動物「珊瑚蟲」",
          "海底五彩繽紛的植物",
          "深海裏的岩石和沙粒",
          "海龜和小丑魚的殼"
      ],
      "answer": "微小的海洋動物「珊瑚蟲」",
      "steps": [
          "第 1 段指出：「其實牠們是由無數微小的海洋動物『珊瑚蟲』日積月累建造而成的。」"
      ]
  },
  {
      "id": "c177",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（八）",
      "passageId": "p8",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "為什麼珊瑚礁被稱為「海洋中的熱帶雨林」？",
      "options": [
          "因為它為數以千計的海洋生物提供棲息地和食物",
          "因為海底經常下很大的雨",
          "因為珊瑚礁的面積比整個海洋還要大",
          "因為熱帶雨林裏也長滿了珊瑚"
      ],
      "answer": "因為它為數以千計的海洋生物提供棲息地和食物",
      "steps": [
          "第 2 段說明珊瑚礁雖只佔海洋小部分，卻養育著數以千計的海洋生物，生態非常豐富。"
      ]
  },
  {
      "id": "c178",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（八）",
      "passageId": "p8",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "近年什麼原因導致不少珊瑚出現「白化現象」？",
      "options": [
          "海水變暖和海洋垃圾增多",
          "小丑魚和海星太多",
          "淺海的水變得太清澈",
          "海浪拍打得太輕柔"
      ],
      "answer": "海水變暖和海洋垃圾增多",
      "steps": [
          "第 3 段寫道：「可惜近年海水變暖加上海洋垃圾增多，令不少珊瑚出現白化現象。」"
      ]
  },
  {
      "id": "c179",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（八）",
      "passageId": "p8",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "根據第 3 段，我們在日常生活中可以怎樣保護珊瑚礁？",
      "options": [
          "減少使用即棄塑膠，到海灘時不亂拋垃圾",
          "到海底採摘珊瑚回家當擺設",
          "多把家裏的魚放進海裏",
          "每天去海灘堆沙堡"
      ],
      "answer": "減少使用即棄塑膠，到海灘時不亂拋垃圾",
      "steps": [
          "第 3 段建議大家減少使用即棄塑膠及不亂拋垃圾，保護海洋生態。"
      ]
  },
  {
      "id": "c180",
      "strand": "reading",
      "strandLabel": "閱讀理解",
      "topic": "閱讀理解（八）",
      "passageId": "p8",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "《奇妙的珊瑚礁》這篇文章的主要目的是什麼？",
      "options": [
          "介紹珊瑚礁的特點和重要性，並呼籲大家保護海洋",
          "教導讀者怎樣在海灘學習潛水",
          "講述一隻小丑魚尋找媽媽的冒險故事",
          "比較世界各地哪個海灘最美麗"
      ],
      "answer": "介紹珊瑚礁的特點和重要性，並呼籲大家保護海洋",
      "steps": [
          "文章先科普珊瑚礁的形成與生態作用，再指出其面臨的危機並呼籲大家保育海洋。"
      ]
  }
];
