# 《小三中文樂園》題庫編寫標準（`questionstandard.md`）

本文件說明如何在 `questions.js` 中為 **《小三中文樂園》** 新增、修改及驗證題目。

---

## 1. 基本規則

1. **檔案位置**：所有題目均存放在 [questions.js](questions.js) 內的 `QUESTIONS` 陣列中。
2. **唯一編號 (`id`)**：每題必須有不重複的 `id`（例如 `'c34'`）。
3. **範疇分類 (`strand` 與 `strandLabel`)**：
   - `'vocab'` → `'字詞與語基'`
   - `'grammar'` → `'標點與句式'`
   - `'paragraph'` → `'段落與書面語'`
   - `'reading'` → `'閱讀理解'`
4. **納入綜合試卷與列印 (`inComprehensive`)**：
   - `true`：會出現於「綜合 25 題練習」及「列印 A4 試卷」。
   - `false`：只出現於「按課題溫習」模式（作額外加強練習）。
5. **必須提供解析 (`steps`)**：每題必須有 `steps` 陣列（至少 1 句），方便學生答錯時即時學習，亦會用於 A4 家長版答案卷。

---

## 2. 題型格式範例

### A. 選擇題（`type: 'choice'`）
> 注意：`answer` 的文字**必須**與 `options` 陣列內其中一項完全相同。

```js
{
  id: 'c34',
  strand: 'vocab',
  strandLabel: '字詞與語基',
  topic: '成語運用',
  type: 'choice',
  inComprehensive: true,
  prompt: '選出最適合填入橫線上的成語：「做事要有恆心，如果＿＿＿，就永遠不會成功。」',
  options: ['專心致志', '半途而廢', '守株待兔', '聚精會神'],
  answer: '半途而廢',
  steps: [
    '「半途而廢」指做事情沒做到一半就放棄，與「有恆心」意思相反。'
  ]
}
```

---

### B. 短答／填充題（`type: 'text'`）
> 支援多個可接受的正確答案，放在 `answers` 陣列中（系統會自動去除前後空白再比對）。

```js
{
  id: 'c35',
  strand: 'vocab',
  strandLabel: '字詞與語基',
  topic: '量詞填充',
  type: 'text',
  inComprehensive: true,
  prompt: '在橫線上填上合適的量詞：「妹妹畫了一＿＿＿美麗的風景畫。」（只需填寫 1 個字）',
  answers: ['幅', '張'],
  placeholder: '輸入量詞',
  steps: [
    '形容圖畫、地圖等平面作品，最常用量詞「幅」（一幅風景畫），亦可接受「張」。'
  ]
}
```

---

## 3. 新增閱讀理解文章（`PASSAGES`）

1. 在 `questions.js` 的 `PASSAGES` 物件內新增文章：
```js
p3: {
  id: 'p3',
  title: '《文章標題》',
  tag: '體裁・主題',
  paragraphs: [
    '第一段內容……',
    '第二段內容……'
  ]
}
```
2. 在對應的題目物件內加上 `passageId: 'p3'`，系統便會自動於題目上方顯示文章及「🔊 朗讀文章」按鈕，列印時亦會自動附上文章。

---

## 4. 新增後檢查與部署

1. **語法與題庫檢查**（於專案目錄執行）：
   ```bash
   node -e "import('./questions.js').then(m => console.log('題目總數:', m.QUESTIONS.length))"
   ```
2. **推送上 GitHub Pages**：
   ```bash
   git add .
   git commit -m "feat: add new chinese practice questions"
   git push origin main
   ```
   推送後約 1 分鐘，GitHub Pages 便會自動更新。
