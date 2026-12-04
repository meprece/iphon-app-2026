// 각 단위의 factor는 해당 묶음의 기준 단위로 바꿀 때 곱하는 값입니다.
const CATEGORIES = {
  "길이": {
    base: "m",
    units: [
      { name: "mm", factor: 0.001 },
      { name: "cm", factor: 0.01 },
      { name: "m", factor: 1 },
      { name: "인치", factor: 0.0254 }
    ]
  },
  "압력": {
    base: "kPa",
    units: [
      { name: "bar", factor: 100 },
      { name: "kPa", factor: 1 },
      { name: "psi", factor: 6.894757 },
      { name: "kgf/cm²", factor: 98.0665 }
    ]
  },
  "부피": {
    base: "L",
    units: [
      { name: "리터", factor: 1 },
      { name: "mL", factor: 0.001 },
      { name: "cc", factor: 0.001 }
    ]
  },
  "열량": {
    base: "kW",
    units: [
      { name: "kcal/h", factor: 0.001162222 },
      { name: "kW", factor: 1 },
      { name: "kJ/h", factor: 0.000277778 },
      { name: "BTU/h", factor: 0.000293071 }
    ]
  }
};

const tabsEl = document.getElementById("tabs");
const rowsEl = document.getElementById("rows");
let current = Object.keys(CATEGORIES)[0];

function format(n) {
  if (!isFinite(n)) return "";
  return String(parseFloat(n.toPrecision(7)));
}

function renderTabs() {
  tabsEl.innerHTML = "";
  Object.keys(CATEGORIES).forEach(function (key) {
    const b = document.createElement("button");
    b.className = "tab" + (key === current ? " active" : "");
    b.textContent = key;
    b.onclick = function () { current = key; renderTabs(); renderRows(); };
    tabsEl.appendChild(b);
  });
}

function renderRows() {
  rowsEl.innerHTML = "";
  const cat = CATEGORIES[current];
  const inputs = [];
  cat.units.forEach(function (u, i) {
    const row = document.createElement("div");
    row.className = "row";
    const input = document.createElement("input");
    input.type = "number";
    input.inputMode = "decimal";
    input.placeholder = "0";
    input.oninput = function () {
      const v = parseFloat(input.value);
      inputs.forEach(function (other, j) {
        if (j === i) return;
        if (isNaN(v)) { other.value = ""; return; }
        other.value = format(v * u.factor / cat.units[j].factor);
      });
    };
    const label = document.createElement("span");
    label.className = "unit";
    label.textContent = u.name;
    row.appendChild(input);
    row.appendChild(label);
    rowsEl.appendChild(row);
    inputs.push(input);
  });
}

renderTabs();
renderRows();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}
