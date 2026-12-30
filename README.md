# 作品展廳

個人網站。直接打開 `index.html` 就能看。

- 改文字、白點說明、展品清單：`src/content.js`
- 改展品造型：`src/sculptures.js`（每件展品一個函式，正面朝 +z）
- 改場景、鏡頭、操作：`src/hall.js`
- 論文與經歷：`index.html`
- 線上試玩：`demo/`，由 `python tools/build-demos.py <放 repo 的資料夾> <慢信 repo 的資料夾>` 從原 repo 產生，不要直接改。慢信要先在 `demo` 分支跑 `npm run build:demo`

合唱團和慢信試玩要透過伺服器開：`npm start` 後打開 http://127.0.0.1:5310

改了 `src/` 之後要重新打包：`npm install`、`npm run build`，會產生 `hall.js`。

`github-readme/` 是 GitHub 首頁（toolmenj/toolmenj）的內容；`redirect/` 是舊網址 `github-wukong-intro/` 的轉址頁。
