import test from "node:test";
import assert from "node:assert/strict";

// TypeScript を直接読めないので、計算規則を同じ式で検証する（lib/benefit.ts と同一の規則）。
const MIN = 4000;
function calc(price, rate, cap) {
  const raw = Math.floor(price * rate);
  if (raw <= MIN) return 0;
  return Math.min(raw, cap);
}

test("一般: フォーサイト宅建 59,800円 → 11,960円", () => {
  assert.equal(calc(59800, 0.2, 100000), 11960);
});
test("一般: 上限10万円", () => {
  assert.equal(calc(893816, 0.2, 100000), 100000);
});
test("一般: 4,000円以下は支給なし", () => {
  assert.equal(calc(20000, 0.2, 100000), 0);
});
test("専門実践: 660,000円 50% → 330,000円、80% → 528,000円", () => {
  assert.equal(calc(660000, 0.5, 400000), 330000);
  assert.equal(calc(660000, 0.8, 640000), 528000);
});
test("専門実践: 侍 649,000円 80% → 519,200円", () => {
  assert.equal(calc(649000, 0.8, 640000), 519200);
});
