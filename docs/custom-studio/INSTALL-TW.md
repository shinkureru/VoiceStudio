# Windows 客製預覽版：免 Git / Node.js / Bun

## 下載及確認來源

1. 登入 GitHub，開啟 [Actions](https://github.com/shinkureru/VoiceStudio/actions)，選擇 Custom studio Windows preview。
2. 確認 run 對應最新 PREVIEW-21.md 所在的提交，且全部測試成功。下載 Artifacts 的 custom-studio-windows-x64，解壓縮到一般資料夾。
3. 其中 electron/release 包含測試安裝檔，custom-preview-info 包含 build.txt 和 SHA256SUMS.txt。兩者必須來自同一 run。若找不到產物，表示尚不能驗收，不要下載來源不明的替代檔。
4. 用 Windows 內建 PowerShell 手動執行 Get-FileHash -Algorithm SHA256 -LiteralPath '完整安裝檔路徑'，逐字比對 SHA256SUMS.txt。也可以在允許執行腳本的環境使用本 Repo 的 Verify-Preview.ps1。不要更改執行原則或停用防護。
5. 測試包沒有正式數位簽章，仍使用原版 app identity。第 21 批預覽版內含停用應用程式更新的標記（須待建置成功並實機確認）；舊版沒有此保護。只在獨立測試 VM / Windows 帳號測試，不覆蓋正式安裝、不匯入私人素材、不啟用自動更新。公司電腦依公司規範。

## 首次操作

在獲准的測試環境打開安裝完成的程式，選繁體中文，按指引安裝運算環境及一個適合的語音模型。測試首頁、短句生成、WAV 匯出、素材庫及關閉程式。模型需另行下載，首次設定需要網路及足夠空間。若尚未取得客製測試包，仍可使用官方穩定版；兩者不是同一版本。

驗收記錄：[ACCEPTANCE-TW.md](ACCEPTANCE-TW.md)。這份流程不會在本機自動執行安裝檔，不需要任何額外的開發工具。
