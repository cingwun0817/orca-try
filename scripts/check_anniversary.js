// 執行：node scripts/check_anniversary.js（沒輸出錯誤即通過）
const assert = require("assert/strict");
const { taipeiToday, anniversary } = require("../anniversary.js");
const at = s => { const [y, m, d] = s.split("-").map(Number); return anniversary({ y, m, d }); };

// 結婚當天與隔天
assert.deepEqual(at("2017-05-03"), { days: 0, years: 0, months: 0, rest: 0, isToday: true, nth: 0, left: 0 });
assert.equal(at("2017-05-04").days, 1);
assert.equal(at("2017-05-04").nth, 1);
assert.equal(at("2017-05-04").left, 364);

// 一週年前一天 / 當天 / 隔天
assert.deepEqual(at("2018-05-02"), { days: 364, years: 0, months: 11, rest: 29, isToday: false, nth: 1, left: 1 });
assert.deepEqual(at("2018-05-03"), { days: 365, years: 1, months: 0, rest: 0, isToday: true, nth: 1, left: 0 });
assert.equal(at("2018-05-04").nth, 2);

// 閏年：2020-02-29 存在，跨過它的一年是 366 天
assert.equal(at("2020-05-03").days - at("2019-05-03").days, 366);
assert.equal(at("2020-02-29").days - at("2020-02-28").days, 1);
assert.equal(at("2020-03-01").days - at("2020-02-28").days, 2);
assert.equal(at("2020-03-02").left, 62); // 3/2 → 5/3：30 + 30 + 2
assert.equal(at("2021-03-02").left, 62);

// 年月日拆解
assert.deepEqual(at("2026-12-14"), { days: 3512, years: 9, months: 7, rest: 11, isToday: false, nth: 10, left: 140 });
const t = at("2027-05-01"); assert.deepEqual([t.years, t.months, t.rest, t.left], [9, 11, 28, 2]);
assert.equal(at("2027-05-03").isToday, true);
assert.equal(at("2027-05-03").nth, 10);

// 時區：台灣 5/3 00:00 = UTC 5/2 16:00
assert.deepEqual(taipeiToday(new Date("2026-05-02T15:59:59Z")), { y: 2026, m: 5, d: 2 });
assert.deepEqual(taipeiToday(new Date("2026-05-02T16:00:00Z")), { y: 2026, m: 5, d: 3 });
assert.deepEqual(taipeiToday(new Date("2024-12-31T16:00:00Z")), { y: 2025, m: 1, d: 1 });

console.log("anniversary: all checks passed");
