const displayText = document.getElementById("displayText");

// State
let currentValue = "0";
let previousValue = null;
let operator = null;
let resetNext = false;

// Update display with scaling
function updateDisplay() {
  displayText.textContent = currentValue;

  const containerWidth = displayText.parentElement.offsetWidth;
  const textWidth = displayText.scrollWidth;

  let scale = 1;
  if (textWidth > containerWidth) {
    scale = containerWidth / textWidth;
    if (scale < 0.5) scale = 0.5; // minimum size
  }
  displayText.style.transform = `scale(${scale})`;
}

// Number input
function inputNumber(num) {
  if (resetNext) {
    currentValue = num;
    resetNext = false;
  } else {
    currentValue = currentValue === "0" ? num : currentValue + num;
  }
  updateDisplay();
}

// Decimal
function inputDecimal() {
  if (!currentValue.includes(".")) {
    currentValue += ".";
    updateDisplay();
  }
}

// Operator
function setOperator(op) {
  if (operator) calculate();
  previousValue = currentValue;
  operator = op;
  resetNext = true;
}

// Calculate
function calculate() {
  if (!operator || previousValue === null) return;

  const a = parseFloat(previousValue);
  const b = parseFloat(currentValue);
  let result = 0;

  if (operator === "+") result = a + b;
  if (operator === "-") result = a - b;
  if (operator === "*") result = a * b;
  if (operator === "/") result = b === 0 ? 0 : a / b;

  currentValue = result.toString();
  operator = null;
  previousValue = null;
  resetNext = true;
  updateDisplay();
}

// Clear
function clearAll() {
  currentValue = "0";
  previousValue = null;
  operator = null;
  resetNext = false;
  updateDisplay();
}

// Toggle sign
function toggleSign() {
  if (currentValue !== "0") {
    currentValue = currentValue.startsWith("-")
      ? currentValue.slice(1)
      : "-" + currentValue;
    updateDisplay();
  }
}

// Percent
function percent() {
  currentValue = (parseFloat(currentValue) / 100).toString();
  updateDisplay();
}

// Events
document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("click", () => {
    // Vibrate on mobile
    if (navigator.vibrate) navigator.vibrate(40);

    const val = btn.textContent;

    // Delete/backspace ⌫
    if (val === "⌫") {
      currentValue = currentValue.slice(0, -1) || "0";
      updateDisplay();
      return;
    }

    // AC
    if (val === "AC") {
      clearAll();
      return;
    }

    // Percent
    if (val === "%") {
      percent();
      return;
    }

    // Toggle sign
    if (val === "+/_") {
      toggleSign();
      return;
    }

    // Equal
    if (val === "=") {
      calculate();
      return;
    }

    // Decimal
    if (val === ".") {
      inputDecimal();
      return;
    }

    // Number
    if (!isNaN(val)) {
      inputNumber(val);

      // Number button press animation (100ms)
      btn.classList.add("active-temp");
      setTimeout(() => btn.classList.remove("active-temp"), 100);
      return;
    }

    // Operators (+ − × ÷)
    if (val === "+" || val === "−" || val === "×" || val === "÷") {
      setOperator(
        val === "×" ? "*" :
        val === "÷" ? "/" :
        val === "−" ? "-" : "+"
      );

      // Operator button press animation (100ms same as number buttons)
      btn.classList.add("active-temp");
      setTimeout(() => btn.classList.remove("active-temp"), 100);
      return;
    }
  });
});


updateDisplay();