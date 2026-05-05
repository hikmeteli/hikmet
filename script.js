const display = document.getElementById("display");
const keys = document.querySelector(".keys");

let current = "0";
let resetNext = false;

function render() {
  display.value = current;
}

function inputValue(value) {
  if (resetNext) {
    current = value === "." ? "0." : value;
    resetNext = false;
    return;
  }

  if (value === ".") {
    const parts = current.split(/[-+*/]/);
    const last = parts[parts.length - 1];
    if (last.includes(".")) return;
  }

  if (current === "0" && value !== ".") {
    current = value;
  } else {
    current += value;
  }
}

function clearAll() {
  current = "0";
}

function deleteLast() {
  if (resetNext) {
    current = "0";
    resetNext = false;
    return;
  }

  current = current.length > 1 ? current.slice(0, -1) : "0";
}

function percent() {
  const num = Number(current);
  if (Number.isFinite(num)) {
    current = String(num / 100);
    resetNext = true;
  }
}

function calculate() {
  try {
    const sanitized = current.replace(/×/g, "*").replace(/÷/g, "/");
    // eslint-disable-next-line no-new-func
    const result = Function(`"use strict"; return (${sanitized})`)();
    if (!Number.isFinite(result)) {
      current = "Xəta";
    } else {
      current = String(Number(result.toFixed(10)));
    }
  } catch {
    current = "Xəta";
  }
  resetNext = true;
}

keys.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const { value, action } = button.dataset;

  if (action === "clear") clearAll();
  else if (action === "delete") deleteLast();
  else if (action === "percent") percent();
  else if (action === "equals") calculate();
  else if (value) inputValue(value);

  render();
});

render();
