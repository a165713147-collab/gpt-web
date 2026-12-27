"use strict";
function calculateCost({ inputTokens, outputTokens, inputPrice, outputPrice, requests }) {
  const values = [inputTokens, outputTokens, inputPrice, outputPrice, requests];
  if (values.some(v => typeof v !== "number" || !Number.isFinite(v) || v < 0)) {
    throw new RangeError("所有用量和价格必须是有限的非负数字。");
  }
  if (![inputTokens, outputTokens, requests].every(Number.isInteger)) {
    throw new RangeError("Token 数量和请求次数必须是整数。");
  }
  const perRequest = inputTokens / 1e6 * inputPrice + outputTokens / 1e6 * outputPrice;
  const perMonth = perRequest * requests;
  if (!Number.isFinite(perRequest) || !Number.isFinite(perMonth)) {
    throw new RangeError("计算结果超出可表示范围。");
  }
  return { perRequest, perMonth };
}

if (typeof module !== "undefined") module.exports = { calculateCost };
if (typeof document !== "undefined") {
  const form = document.querySelector("#calculator");
  const ids = ["inputTokens", "outputTokens", "inputPrice", "outputPrice", "requests"];
  const format = n => new Intl.NumberFormat("en-US", {
    style: "currency", currency: "USD", maximumFractionDigits: 8
  }).format(n);
  function render() {
    const error = document.querySelector("#error");
    if (!form.checkValidity()) {
      error.hidden = false;
      error.textContent = "请检查输入值。";
      return;
    }
    try {
      const values = Object.fromEntries(ids.map(id => [id, document.getElementById(id).valueAsNumber]));
      const result = calculateCost(values);
      document.querySelector("#perRequest").textContent = format(result.perRequest);
      document.querySelector("#perMonth").textContent = format(result.perMonth);
      error.hidden = true;
    } catch (e) {
      error.textContent = e.message;
      error.hidden = false;
    }
  }
  form.addEventListener("submit", event => { event.preventDefault(); render(); });
  form.addEventListener("input", render);
  render();
}
