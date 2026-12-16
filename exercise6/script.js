const display = document.getElementById("display");
const valueButtons = document.querySelectorAll(".num, .op");
const equalsBtn = document.getElementById("equalsBtn");
const clearBtn = document.getElementById("clearBtn");
const backBtn = document.getElementById("backBtn");

let justCalculated = false;

function appendValue(token) {
  if (justCalculated) {
    display.value = /[0-9]/.test(token) ? token : display.value + token;
    justCalculated = false;
    return;
  }

  const current = display.value;
  const isOperator = ["+", "-", "*", "/"].includes(token);
  const lastChar = current.slice(-1);

  if (isOperator && ["+", "-", "*", "/"].includes(lastChar)) {
    display.value = current.slice(0, -1) + token;
    return;
  }

  display.value = current + token;
}

function calculateExpression() {
  const expr = display.value.trim();

  if (!expr) {
    alert("Vui lòng nhập phép tính!");
    return;
  }

  // Chỉ cho phép số, khoảng trắng, dấu chấm thập phân và 4 phép toán cơ bản
  if (!/^[0-9+\-*/.\s]+$/.test(expr)) {
    alert("Biểu thức nhập không hợp lệ!");
    return;
  }

  // Kiểm tra trường hợp chia cho 0 (ví dụ /0, / 0, /0.0)
  if (/\/\s*0(?:\.0+)?(?![0-9.])/.test(expr)) {
    alert("Lỗi: Không thể chia cho 0!");
    return;
  }

  try {
    const result = Function(`"use strict"; return (${expr});`)();
    if (typeof result !== "number" || !Number.isFinite(result)) {
      alert("Phép tính không hợp lệ hoặc vượt giới hạn số!");
      return;
    }
    display.value = String(result);
    justCalculated = true;
  } catch {
    alert("Biểu thức không hợp lệ!");
  }
}

valueButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    appendValue(btn.dataset.value);
  });
});

equalsBtn.addEventListener("click", calculateExpression);

clearBtn.addEventListener("click", () => {
  display.value = "";
  justCalculated = false;
});

backBtn.addEventListener("click", () => {
  display.value = display.value.slice(0, -1);
  justCalculated = false;
});

display.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    calculateExpression();
  }
});