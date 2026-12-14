# orca-try

婚紗照回憶相簿：純靜態頁面，直接開 `index.html` 或放 GitHub Pages 即可。

- 照片不放 repo，從公開的 Google Drive 資料夾以縮圖網址載入。
- `photos.js` 是照片清單（檔名 + Drive fileId），重新產生：`python3 scripts/build_photos.py`
- `anniversary.js` 是結婚紀念日計數（以台灣時間計算），檢查：`node scripts/check_anniversary.js`
