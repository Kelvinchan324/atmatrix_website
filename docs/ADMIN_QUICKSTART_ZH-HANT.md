# A.T.Matrix 網站管理員快速操作指南

本指南供香港同事在不修改程式碼的情況下，新增或修改 STEAM 課程、課程路線、服務、研發項目及新聞。

## 重要概念

- 管理頁只在本機運作，公眾網站沒有修改功能。
- 在管理頁按儲存，只會更新電腦內的檔案，不會立即發布。
- 每次修改後必須執行 `npm run verify`，再由獲授權同事部署至 Netlify。
- 英文內容不會自動產生繁體中文翻譯，發布前必須檢查兩個語言版本。

## 1. 開啟專案

在專案資料夾開啟 PowerShell：

```powershell
cd "C:\Users\User\Documents\GitHub\atmatrix_website"
```

## 2. 先備份

```powershell
npm run admin:backup
```

成功時會顯示新備份檔案的位置。請勿在未備份的情況下大量刪除或重新排序內容。

## 3. 啟動管理頁

密碼必須最少 12 個字元，而且只在目前的 PowerShell 視窗使用：

```powershell
$env:LOCAL_ADMIN_PASSWORD='請換成私人而且最少12字元的密碼'
npm run admin
```

瀏覽：<http://localhost:3000/admin>

完成工作後在 PowerShell 按 `Ctrl+C` 關閉管理工具。

## 4. 新增課程

1. 選擇 **STEAM Courses**。
2. 輸入課程名稱及簡介。
3. 選擇正確的課程路線（Track）。
4. 按正式課程目錄選擇學術級別：基礎級（Foundation）、探索級（Explorer）、進階級（Advanced）、跨級範圍或進階綜合專題（Advanced capstone）。
5. 輸入課程編號、建議年齡、年級、先修要求及參考時數。
6. 輸入學習成果、適合對象及課題；課題每行一項。
7. 上載已獲批准的圖片。
8. 檢查預覽後按新增。
9. 在右邊列表確認級別與課程編號，再調整次序。
10. 開啟 `/steam-courses`，分別以英文、繁體中文及簡體中文檢查顯示效果。

刪除 Track 會同時刪除其下所有課程，操作前必須再次備份。

## 5. 服務、研發及新聞

- **Services：** 功能每行一項；技術規格使用 `名稱: 內容` 格式。
- **R&D：** 清楚分開現有成果、下一階段目標及需要的支援；不要公開機密技術或未證實數據。
- **News：** 核對人名、職銜、日期及機構名稱；確認相片人物及標誌有發布許可；填寫圖片描述。

圖片接受 PNG、JPG/JPEG、WebP 或 GIF，最大 10 MB。建議網站圖片小於 500 KB。

## 6. 檢查中英文

修改後逐頁檢查：

- 首頁
- STEAM Courses
- Services
- R&D
- News
- Contact & About

切換 **ENG**、**繁中** 及 **简中**。如果新增內容在中文模式仍顯示英文，請 IT 同事以相同 ID 更新 `src/content/zhHantContent.js`；簡體中文會由繁體內容自動轉換，但技術名詞仍要人工覆核。

## 7. 驗證及發布

先關閉管理工具，再執行：

```powershell
npm run verify
```

只有全部驗證及 build 成功才可交給獲授權同事部署。詳細步驟請參閱 [Netlify 部署手冊](../DEPLOYMENT_GUIDE.md)。

## 8. 還原錯誤

最近一次儲存出錯時：

```powershell
Copy-Item src\content\content.json src\content\content.problem.json
Copy-Item src\content\content.backup.json src\content\content.json
npm run validate:site
```

如需更早的版本，先查看：

```powershell
Get-ChildItem backups\content | Sort-Object LastWriteTime -Descending
```

不要在另一位管理員仍在修改時還原資料。

完整英文說明：[ADMIN_GUIDE.md](../ADMIN_GUIDE.md)。
