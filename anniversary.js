// 結婚紀念日計數：日期一律以台灣時間（Asia/Taipei）計算，不受看的人裝置時區影響。
// 瀏覽器直接 <script> 載入；node 端給 scripts/check_anniversary.js 測試用。
const WEDDING = { y: 2017, m: 5, d: 3 };

// 現在這一刻在台灣是幾年幾月幾日
function taipeiToday(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Taipei", year: "numeric", month: "numeric", day: "numeric",
  }).formatToParts(now);
  const get = t => +parts.find(p => p.type === t).value;
  return { y: get("year"), m: get("month"), d: get("day") };
}

// 純日期運算（用 UTC 當作無時區的日曆，不會有夏令時間問題）
function anniversary({ y, m, d }) {
  const day = (Y, M, D) => Date.UTC(Y, M - 1, D) / 864e5;
  const today = day(y, m, d);
  const days = today - day(WEDDING.y, WEDDING.m, WEDDING.d);

  // 滿幾個月：每月的 3 號一定存在，不用處理月底
  const months = (y - WEDDING.y) * 12 + (m - WEDDING.m) - (d < WEDDING.d ? 1 : 0);
  const rest = today - day(WEDDING.y, WEDDING.m + months, WEDDING.d);

  const isToday = m === WEDDING.m && d === WEDDING.d;
  const nextYear = (m < WEDDING.m || (m === WEDDING.m && d <= WEDDING.d)) ? y : y + 1;
  return {
    days,
    years: Math.floor(months / 12), months: months % 12, rest,
    isToday,
    nth: nextYear - WEDDING.y,                       // 當天就是這一週年，否則是下一個
    left: day(nextYear, WEDDING.m, WEDDING.d) - today, // 當天為 0
  };
}

if (typeof module !== "undefined") module.exports = { taipeiToday, anniversary };
