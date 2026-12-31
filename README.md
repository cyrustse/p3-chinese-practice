# 📚 小三中文樂園（Hong Kong EDB P3 Chinese Practice）

🌐 **立即線上試玩**：https://cyrustse.github.io/p3-chinese-practice/

專為香港小學三年級學生設計的互動中文學習與溫習網站，緊貼香港教育局《中國語文教育學習領域課程指引》第一學習階段重點，結合「5 大中文探險島」、「133 題完整題庫與 A4 列印」及「自由練字與成語室」，免登入即開即用。

## ✨ 核心特色

### 🗺️ 5 大中文探險島（30 關互動挑戰）
1. **🔍 捉錯別字偵探社**：互動「句中捉錯字」（直接點擊句子中的錯別字方塊並選擇正字修正）＋ 部首與量詞。
2. **🏮 成語與字詞閣**：互動四字成語砌字塊（`守株待兔`、`半途而廢`、`畫蛇添足`）＋ 近反義詞與多音字。
3. **✍️ 標點與修辭坊**：比喻 vs 擬人分類、因果 vs 轉折關聯詞分類、標點符號運用。
4. **🧩 句子與段落工廠**：互動詞組重組句子、排句成段卡片排序 ＋ 粵語口語與規範書面語辨析。
5. **📖 故事閱讀島**：附廣東話文章朗讀的記敘與寓言篇章 ＋ 是非分類與閱讀理解挑戰。

### 📝 133 題完整題庫與 A4 列印
- 內置 **133 題**香港小三中文題及 **6 篇原創閱讀理解文章**（含 **25 題**綜合練習卷及按課題分類溫習）。
- 支援廣東話（`zh-HK`）朗讀題目、選項及閱讀文章，配 2×2 田字格手寫練字板。
- 支援一鍵列印 **A4 純試題卷** 或 **連答案及語文解析家長卷**。

### ✏️ 自由練字與成語室 & 遊戲化
- **田字格臨摹練字板**：內置小三常錯字半透明臨摹字帖（`厲`、`妨`、`鮮`、`富`、`須`、`敢`、`謝`、`舞`）。
- **成語故事發聲卡**：點擊成語即可聆聽廣東話解釋與例句。
- Web Audio 輕快音效（可靜音）、星星與連對 Combo、5 大主題徽章牆、錯題重溫本（`localStorage` 自動儲存）。

## 📁 檔案結構

- `index.html` — 主頁面與 A4 列印區
- `styles.css` — 響應式介面、田字格與 A4 列印樣式
- `app.js` — 探險島、133 題庫練習、自由練字室與列印邏輯
- `stages-data.js` — 5 大中文探險島（30 個互動挑戰）、易錯字與成語卡資料
- `questions.js` — 133 題完整中文題庫、6 篇閱讀理解與溫習重點
- `audio-engine.js` — Web Audio 合成音效與廣東話語音朗讀
- `questionstandard.md` — 新增中文題目的標準格式說明

## 🚀 本地運行

```bash
python3 -m http.server 8000
# 然後在瀏覽器開啟 http://localhost:8000/
```

## 🌈 小三互動學習樂園系列
- 🔢 [小三數學樂園](https://cyrustse.github.io/p3-math-practice/)
- 📚 [小三中文樂園](https://cyrustse.github.io/p3-chinese-practice/)
- 🔤 [P3 English Practice](https://cyrustse.github.io/p3-english-practice/)
- 🎨 [小三藝術樂園](https://cyrustse.github.io/p3-arts-practice/)
- 🔬 [小三科學樂園](https://cyrustse.github.io/p3-science-practice/)
- 🌏 [小三人文樂園](https://cyrustse.github.io/p3-pshe-practice/)
- 💻 [小三科技樂園](https://cyrustse.github.io/p3-tech-practice/)
