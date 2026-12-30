// 展品文字。數字都取自各 repo 的 README／報告；pins 的 at 是展品本身的座標（公尺）。
const GH = 'https://github.com/toolmenj/';

export const PIECES = [
  {
    id: 'manxin', repo: GH + 'manxin', demo: 'demo/manxin/', color: '#1f6b4c',
    zh: { t: '慢信', by: '團隊作品・網頁 App', meta: ['React', 'TypeScript', 'Node.js'],
      d: '模擬寫信、寄信、收信的網頁 App。寫錯不能刪，只能劃掉；寫完到櫃台挑信封、貼郵票、蓋郵戳，再投進郵筒。收件人收到通知後，自己打開信封。試玩時信約 10 秒就送達。' },
    en: { t: 'Slow Mail', by: 'Team project · Web app', meta: ['React', 'TypeScript', 'Node.js'],
      d: 'A web app for writing, posting and receiving letters. You can’t delete a mistake, only cross it out. At the counter you pick an envelope, stamp it, postmark it and drop it in the postbox. The recipient gets a notice and opens it themselves. In the demo, letters arrive in about 10 seconds.' },
    img: 'manxin-home.jpg',
    pins: [
      { at: [0, 0.86, 0.36], img: 'manxin-post.jpg', zh: ['投信口', '在櫃台挑信封和郵票，蓋上郵戳，再把信拖進郵筒的投信口。畫面由組員手繪。'], en: ['Letter slot', 'Pick an envelope and a stamp, postmark it, then drag the letter into the slot. The artwork is hand-drawn by a teammate.'] },
      { at: [0.5, 0.3, 0.44], img: 'manxin-desk.jpg', zh: ['信', '沒有復原、沒有橡皮擦，也不能複製貼上。劃掉的痕跡會留在紙上，真的不行就謄一張新的。'], en: ['The letter', 'No undo, no eraser, no paste. Crossed-out words stay on the page. If it’s beyond saving, you copy it out again.'] },
    ],
  },
  {
    id: 'wood', repo: GH + 'Wood-Identificaiton', color: '#8a4f2a',
    zh: { t: '樟科木材辨識', by: '研究・與林業試驗所合作', meta: ['Vision Transformer', 'PyTorch', 'ACPA 2025'],
      d: '用平板掃描器掃描木材切面，再由 Vision Transformer 分辨 10 種樟科木材，協助追查盜伐與驗證木材貿易。最佳模型的測試準確率是 97.17%。' },
    en: { t: 'Timber Identification', by: 'Research · with the Taiwan Forestry Research Institute', meta: ['Vision Transformer', 'PyTorch', 'ACPA 2025'],
      d: 'A flatbed scanner captures the cut face of the wood, and a Vision Transformer tells ten Lauraceae species apart, to help trace illegal logging and verify trade. The best model reaches 97.17% test accuracy.' },
    img: 'wood-species.jpg',
    pins: [
      { at: [0.42, 0.66, 0.4], img: 'wood-scan.jpg', zh: ['放大鏡裡', '這是 1200 DPI 的真實掃描影像。圓孔是導管，直線是木質線，模型靠這些紋理分辨樹種。'], en: ['Under the lens', 'A real 1200 DPI scan. The round holes are vessels and the lines are rays: the texture the model reads to name a species.'] },
      { at: [-0.3, 1.15, 0.2], img: 'wood-matrix.jpg', zh: ['容易認錯的樹種', '錯誤集中在大葉楠、香楠和香桂。混淆矩陣裡最大的一格錯誤，是 43 張香桂被認成大葉楠。'], en: ['Where it slips', 'Errors cluster in three look-alike species. The largest single confusion is 43 scans of Cinnamomum randaiense read as Machilus kusanoi.'] },
    ],
  },
  {
    id: 'esun', repo: GH + 'esun-agent', demo: 'demo/esun/', report: true, color: '#2f6f7a',
    zh: { t: 'AI 基金經理人', by: '2026 玉山 AI CUP 參賽專案', meta: ['LLM Agent', 'LightGBM', 'Python'],
      d: '每天自動產出 ETF 投資計畫的 Agent。機器學習先替高波動股票排序，語言模型讀重大訊息後可以否決或降權，最後由規則檢查器把關。' },
    en: { t: 'AI Fund Manager', by: 'Entry for the 2026 E.SUN AI Cup', meta: ['LLM agent', 'LightGBM', 'Python'],
      d: 'An agent that writes an ETF investment plan every trading day. Machine learning ranks high-volatility stocks, a language model reads company filings and may veto or cut a position, and a rule checker has the final say.' },
    img: 'esun-backtest.jpg',
    pins: [
      { at: [0, 0.98, 0.26], img: 'esun-backtest.jpg', zh: ['Agent', '語言模型的每一次否決或降權，都必須附上原始證據。沒有證據，程式會直接拋錯。'], en: ['The agent', 'Every veto or cut by the language model must cite its original source. Without evidence, the program raises an error.'] },
      { at: [0.62, 0.74, 0.4], img: 'esun-backtest.jpg', zh: ['22 根柱子', '代表投資組合裡的 22 檔股票。回測的全期報酬高於等權基準，但 2026 年 5 月底到 10 月是 −6.7%，落後基準的 +11.8%。'], en: ['22 columns', 'One for each stock held. The full backtest beat the equal-weight baseline, but from late May to October 2026 it returned −6.7% against the baseline’s +11.8%.'] },
      { at: [-0.7, 0.16, 0.6], img: 'esun-backtest.jpg', zh: ['外圈', '規則檢查器。模擬 24 個交易日，每天的計畫都能提交，沒有任何一份被拒收。'], en: ['Outer ring', 'The rule checker. Across 24 simulated trading days, every plan was ready to submit and none was rejected.'] },
    ],
  },
  {
    id: 'mev', repo: GH + 'MEV-Sharing-Analysis-from-the-Perspective-of-the-Ultimatum-Game', color: '#34508f',
    zh: { t: '區塊怎麼分', by: '區塊鏈導論・四人小組專題', meta: ['賽局理論', 'Ethereum', '92,587 個區塊'],
      d: '把以太坊上 Builder 付錢給 Proposer 的過程，看成多人競爭的最後通牒賽局：先推導理論上該怎麼分，再用 14 天的公開出價資料檢驗。' },
    en: { t: 'Splitting the Block', by: 'Blockchain course · Team of four', meta: ['Game theory', 'Ethereum', '92,587 blocks'],
      d: 'On Ethereum, builders pay proposers to have their block chosen. We model this as an ultimatum game with many competing bidders, derive the split theory predicts, then test it on 14 days of public bids.' },
    img: 'mev-share.jpg',
    pins: [
      { at: [-0.62, 0.62, 0.24], img: 'mev-share.jpg', zh: ['較重的一邊', 'Proposer 拿到區塊價值的 64%（中位數），高於最後通牒實驗裡常見的四到五成。'], en: ['The heavier side', 'The median proposer receives 64% of the block’s value, more than the 40–50% usually offered in ultimatum experiments.'] },
      { at: [0.62, 0.78, 0.24], img: 'mev-builders.jpg', zh: ['較輕的一邊', '剩下的由 Builder 留著。最大的一家 Builder 市占 53%，留下的比例也最高。'], en: ['The lighter side', 'Builders keep the rest. The largest builder wins 53% of blocks and also keeps the largest share.'] },
      { at: [0, 1.32, 0.1], img: 'mev-rival.jpg', zh: ['支點', '決定價格的是第二名：得標價與對手最高出價的比值，中位數是 0.9997。'], en: ['The pivot', 'The runner-up sets the price. The median ratio of the winning bid to the best rival bid is 0.9997.'] },
    ],
  },
  {
    id: 'n2v', repo: GH + 'n2v-denoising', color: '#6a5a86',
    zh: { t: '從雜訊裡認出一隻雞', by: '課程專題・自監督影像去噪', meta: ['Noise2Void', 'TensorFlow', 'U-Net'],
      d: '用 Noise2Void 去除影像雜訊，訓練時不需要乾淨的對照圖。測試影像來自雞舍，所以這件展品是一隻從雜訊裡浮現的雞。' },
    en: { t: 'A Hen Out of the Noise', by: 'Course project · Self-supervised denoising', meta: ['Noise2Void', 'TensorFlow', 'U-Net'],
      d: 'Image denoising with Noise2Void, which trains without any clean reference images. The test pictures come from a poultry house, so this piece is a hen emerging from noise.' },
    img: 'n2v-pair.jpg', cap: { zh: '左：原圖　右：去噪後', en: 'Left: original. Right: denoised.' },
    pins: [
      { at: [-0.55, 0.95, 0.2], img: 'n2v-pair.jpg', zh: ['雜訊端', '方法的前提是：相鄰像素彼此相關，雜訊則各自獨立。所以看周圍，就能猜出這一格原本的樣子。'], en: ['The noisy end', 'The method assumes neighbouring pixels are related while noise is independent, so the surroundings can predict what a pixel should be.'] },
      { at: [0.2, 0.62, 0.36], img: 'n2v-pair.jpg', zh: ['黑色那一格', '訓練時把部分像素遮住，要模型從旁邊猜回來。看不到答案，就沒辦法直接照抄雜訊。'], en: ['The black cell', 'During training some pixels are hidden and the model must guess them from their neighbours. It can’t copy noise it can’t see.'] },
    ],
  },
  {
    id: 'choir', repo: GH + 'minion-choir', demo: 'demo/choir/', color: '#c08a1e', ui: '#8a5f0c',
    zh: { t: '3D 合唱團', by: '個人作品・互動網頁', meta: ['three.js', 'Web Audio', '純前端'],
      d: '九個角色站在舞台上，點誰，誰就接著唱下一句，也能整團合唱一整首。原作的角色模型有版權，這裡的木偶是另外做的。點點看，他們會出聲。' },
    en: { t: '3D Choir', by: 'Personal project · Interactive page', meta: ['three.js', 'Web Audio', 'Front end only'],
      d: 'Nine characters on a stage. Click one and it sings the next line, or let the whole choir perform a song. The original models are copyrighted, so these wooden singers were made for this hall. Click them, they make sound.' },
    img: 'choir-score.jpg',
    pins: [
      { at: [0.72, 0.2, 0.5], img: 'choir-score.jpg', zh: ['樂譜', '歌用簡譜輸入，可以換調、改速度，也能貼上自己的歌。唱完還能錄成影片下載。'], en: ['The score', 'Songs are typed in numbered notation. You can change key and tempo, paste your own, and record the performance as a video.'] },
      { at: [-0.64, 0.86, 0], img: 'choir-score.jpg', zh: ['九種聲音', '每個角色各用一個不同的底聲。每個取樣都量過音高和平穩度，不合格的不收。'], en: ['Nine voices', 'Each character has its own base voice. Every sample is checked for pitch and steadiness, and rejected if it fails.'] },
    ],
  },
];

export const UI = {
  zh: {
    title: '鄧杰修 Jay Teng', name: '鄧杰修', sub: 'Jay Teng',
    intro: '臺大生機所碩士生，研究機器學習與電腦視覺，主題是作物影像辨識。這裡展出我公開的六件作品。',
    enter: '開始參觀', works: '作品', papers: '論文', about: '關於我', contact: '聯絡', home: '回到入口',
    next: '下一件', back: '回到入口', code: '看原始碼', play: '直接試玩', read: '看互動報告', close: '關閉', prev: '上一件', hide: '收起說明', show: '展開說明',
    hint: '拖曳可以轉動展品，白點有說明', zoom: '放大圖片', lang: 'EN', langLabel: 'Switch to English', turn: '轉動展品', nogl: '這個瀏覽器無法顯示 3D 展廳，以下是作品列表。',
  },
  en: {
    title: 'Jay Teng', name: 'Jay Teng', sub: '鄧杰修 Chieh-Hsiu Teng',
    intro: 'Master’s student in Biomechatronics Engineering at National Taiwan University, working on machine learning and computer vision for crop images. Six of my public projects are on show here.',
    enter: 'Start the tour', works: 'Works', papers: 'Papers', about: 'About', contact: 'Contact', home: 'Back to entrance',
    next: 'Next piece', back: 'Back to entrance', code: 'View source', play: 'Try it live', read: 'Open the report', close: 'Close', prev: 'Previous piece', hide: 'Hide notes', show: 'Show notes',
    hint: 'Drag to turn the piece. White dots open notes.', zoom: 'Enlarge image', lang: '中文', langLabel: '切換成中文', turn: 'Turn the piece', nogl: 'This browser can’t show the 3D hall, so here is the list of works.',
  },
};
