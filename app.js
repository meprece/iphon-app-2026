// 각 단위의 factor는 해당 묶음의 기준 단위로 바꿀 때 곱하는 값입니다.
const CATEGORIES = {
  "길이": {
    units: [
      { name: "mm", factor: 0.001 },
      { name: "cm", factor: 0.01 },
      { name: "m", factor: 1 },
      { name: "인치", factor: 0.0254 }
    ]
  },
  "압력": {
    units: [
      { name: "bar", factor: 100 },
      { name: "kPa", factor: 1 },
      { name: "psi", factor: 6.894757 },
      { name: "kgf/cm²", factor: 98.0665 }
    ]
  },
  "부피": {
    units: [
      { name: "리터", factor: 1 },
      { name: "mL", factor: 0.001 },
      { name: "cc", factor: 0.001 }
    ]
  },
  "열량": {
    units: [
      { name: "kcal/h", factor: 0.001162222 },
      { name: "kW", factor: 1 },
      { name: "BTU/h", factor: 0.000293071 }
    ]
  }
};

const rowsEl = document.getElementById("rows"); rowsEl.style.cssText = "display:grid;grid-template-columns:1fr 1fr;column-gap:12px;align-items:start;";

function format(n) {
  if (!isFinite(n)) return "";
  return String(parseFloat(n.toPrecision(7)));
}

function renderGroup(title, cat) {
  const section = document.createElement("section");
  const heading = document.createElement("h2");
  heading.textContent = title;
  heading.style.cssText = "font-size:17px;font-weight:700;color:#111;background:#d9dbe3;padding:8px 12px;border-radius:10px;margin:16px 0 10px;";
  section.appendChild(heading);

  const inputs = [];
  cat.units.forEach(function (u, i) {
    const row = document.createElement("div");
    row.className = "row";
    const input = document.createElement("input");
    input.type = "number";
    input.inputMode = "decimal";
    input.placeholder = "0"; input.style.fontSize = "18px";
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
    section.appendChild(row);
    inputs.push(input);
  });
  rowsEl.appendChild(section);
}

Object.keys(CATEGORIES).forEach(function (key) {
  renderGroup(key, CATEGORIES[key]);
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}
