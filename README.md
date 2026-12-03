# 黏土守護谷｜國中自然 生物 下冊 第5章 生物多樣性與生態保育

黏土動畫風的互動式學習網站，放在「生物學習網站」總入口之下（學生用總入口的同一個帳號登入）。

- 網址：https://batyunching.github.io/bio2-ch5/
- 總入口：https://batyunching.github.io/bio/
- 老師進度室：https://batyunching.github.io/bio2-ch5/teacher.html

## 內容

| 頁面 | 說明 |
|---|---|
| `index.html` | 守護谷地圖（完成的地區會恢復色彩）、角色介紹、徽章 |
| `intro.html` | 開場小劇場：臺灣黑熊的危機＋課堂投票 |
| `unit5-1.html` | 5-1 多樣森林：生物多樣性三層次、育種（P.154～155） |
| `unit5-2.html` | 5-2 危機小鎮：開發、汙染、優養化、生物放大、入侵種、過度利用（P.156～163） |
| `unit5-3.html` | 5-3 守護溼地：保育理念、保護區、公民行動、國際公約（P.164～173） |
| `summary.html` | 重點整理心智圖＋國家公園黏土章 |
| `quiz.html` / `mistakes.html` | 闖關總複習（88 題）／錯題罐 |
| `games/` | 巡守隊訓練場 5 款遊戲：多樣性分類輸送帶、石小虎回家路、藻藻池塘急診室、邊境守門犬、守護谷議事廳 |
| `teacher.html` | 老師進度室（全班進度、遊戲分數、答對率、課堂投票結果） |

每個單元四步驟：小短劇 → 重點卡 → 小練習 → 遊戲。右上角可切換「授課模式／自學模式」，授課模式有挖空重點卡、倒數計時、抽籤、分組計分、教學提示。

## 上線步驟（第一次）

1. 在 GitHub 把 `bio2-ch5` 這個 repository 設為 **Public**（Settings → General → Danger Zone → Change visibility）。
2. 開啟 GitHub Pages：**Settings → Pages → Build and deployment → Source：Deploy from a branch → Branch：`main`、資料夾 `/ (root)` → Save**。約 1～2 分鐘後網址生效。
3. 總入口 `bio` 已加入第5章卡片（`js/portal-common.js`）。
4. **Firebase 資料庫規則**（排行榜與課堂投票需要）：到 Firebase Console → 專案 `bio-ch2-bingo` → **Build → Realtime Database → Rules** 分頁，把 `bio/database.rules.json`（本資料夾 `總入口要更新的檔案/database.rules.json` 也有一份）整個貼上 → 按 **Publish**。

## 雲端資料位置

- 學習紀錄：`students/{班級-座號}/data/b2ch5`（由總入口的 `account.js` 同步，前綴 `b2ch5.`）
- 排行榜：`leaderboards/b2ch5-{sort|tiger|pond|border|council}/{班級}/{班級-座號}`
- 課堂投票：`polls-b2ch5/{bear-threat|tiger-park}/{班級}/{班級-座號}`

直接在電腦雙擊開啟（file://）時是離線模式：可以正常學習，紀錄只存在這台電腦的瀏覽器裡，題庫與授課模式都能使用。

## 著作權自我檢查

| 項目 | 狀態 |
|---|---|
| 角色（糰糰熊、石小虎、藻藻、萍萍、檢疫犬） | 本站原創，程式繪製 SVG |
| 地圖、圖解、食物網圖 | 本站原創 SVG，未使用課本或練習本圖片 |
| 題目 | 依練習本與課本重點**改寫**，僅供登入的學生使用 |
| 字型 | Google Fonts（Zen Maru Gothic、Noto Sans TC，OFL 授權） |
| 外部程式庫 | 無（只使用總入口的 account.js 與 Firebase） |
| 表情符號 | 使用者裝置內建字型顯示 |
