# VoiceStudio 個人工作站｜第一批開發與驗收

本 Fork 保留原始 VoiceStudio 的 Electron / React 介面、FastAPI 後端、模型與 AGPL-3.0 授權。第一批只調整首頁創作入口與使用指引，不更換引擎、不修改資料庫、不新增依賴、不開啟遠端服務。

## 不安裝開發工具：先驗收原版

1. 從 [官方穩定版](https://github.com/debpalash/VoiceStudio/releases/latest) 下載符合電腦平台的安裝檔，核對同一版本的 SHA256SUMS.txt。Windows 若顯示未簽章，先核對來源與校驗值，不略過公司安全政策。
2. 開啟程式，從地球圖示選擇繁體中文。既有語言選擇會保留。
3. 依畫面指引安裝運算環境；官方文件標示最低可用空間約 5–9 GiB，模型空間另計。先選支援硬體與中文的單一模型，不必安裝全部模型。
4. 使用官方範例聲音或自己／已獲同意的錄音，輸入「每一個空間，都有屬於自己的故事。」生成並試聽，確認能匯出音檔。
5. 記錄作業系統、GPU 型號、RAM、選擇的模型、耗時與任何錯誤訊息。不要上傳聲音素材或 API 金鑰到公開 Repo。

官方安裝版不包含本 Fork 的修改；客製版需要另行建置及驗收。

## 網頁操作：不需要在客戶端安裝開發工具

官方安裝版已包含網頁介面。家中主機開啟程式後，在同一個可信任區域網路內，使用頁尾 Local → Network，依程式顯示的位址及 PIN 在另一裝置瀏覽器登入。完成後關閉分享。外部網路使用 [私有遠端架構](../remote-gpu.md) 與 HTTPS、API 驗證，禁止直接將 3900/3901 對公網開放；公司端須遵守資訊安全規範。GitHub Pages 不能執行 AI 後端。

## 開發分支與驗收

分支：feature/custom-studio；上游 main 保留，不直接合併未驗證修改。

第一批首頁：聲音克隆、聲音設計、影片配音、逐字稿提升為四個主要入口；模型管理直接進入既有 /settings/models；其他工作區與近期專案、原作者及授權資訊保留。桌面寬版空白工作台為兩欄，窄版和已有近期作品時維持適合的單欄入口。不新增網路請求。

驗收：
- 四個主要入口與五個次要入口都能進入原有路由；模型管理可開啟。
- 寬窄視窗及明暗主題沒有水平溢位、文字截斷或鍵盤焦點遺失。
- 繁體中文與其他語言均能切換，已儲存偏好不受影響。
- 既有專案及語音資料未被改寫。
- 有模型環境後，實際測試生成、試聽、匯出及遠端連線。

開發者：使用 Node.js 22、Bun，依根目錄 README 與 [Electron 開發文件](../../electron/README.md) 啟動。根目錄執行 `bun run dev:web`（預設 localhost:3901），或 `bun run dev` 啟動桌面版。執行 `bun run typecheck`、`bun run test`、`bun run build:web`，再進行人工驗收。

授權：程式碼 AGPL-3.0；模型、聲音及輸出另有授權條件。預設 OmniVoice 權重為非商業授權，商用前須確認模型授權。

## 客製版免開發工具驗收

在本 Fork 的 Actions 啟用工作流程（Fork 預設可能停用）。選擇 **Custom studio web verification**，確認最新 feature/custom-studio 提交的 typecheck、單元測試及 web build 都成功。產物 custom-studio-web 是前端靜態建置，不能單獨執行 AI；僅用於部署到相容且已驗證的 VoiceStudio 後端。不能直接把它當作 GitHub Pages 完整服務。

需要 Windows 安裝檔時，使用上游已存在的 **Electron packaging rehearsal** 工作流程，Run workflow 時選擇 feature/custom-studio（若 Actions 未顯示手動入口，先確認預設分支上的 workflow 與權限）。它不發佈正式 Release；成功後下載 electron-rehearsal-win32-x64 產物，解壓並核對檔案及建置來源。這是未簽章測試版，不應覆蓋正式版或在公司規則不允許的環境執行。尚未成功建置前不要宣稱已有客製安裝檔。


## 第 01～11 批整合驗收

[驗收清單](ACCEPTANCE-TW.md)；[Actions 建置紀錄](https://github.com/shinkureru/VoiceStudio/actions)。新版 workflow 額外保存 custom-studio-build-info（commit、run ID、工具版本及靜態檔案 SHA256），供對照同一 run 的 custom-studio-web。雜湊只證明檔案完整性，不是數位簽章，也不代表 AI 引擎已實測。
