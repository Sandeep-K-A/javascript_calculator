const displayInput = document.getElementById("input-box");
const displayExpression = document.getElementById("expression");

let currentExpression = "";
let isResultDisplayed = false;

const numberButtons = document.querySelectorAll(".btn-num:not(.btn-dot)");
const operatorButtons = document.querySelectorAll(".btn-op");
const dotButton = document.getElementById("btn-dot");
const clearAllButton = document.getElementById("btn-clearAll");
const deleteLastButton = document.getElementById("btn-del");
const percentageButton = document.getElementById("btn-percentage");
const calculateButton = document.getElementById("btn-calculate");
const squareButton = document.getElementById("btn-square");
const cubeButton = document.getElementById("btn-cube");

const allButtons = [...numberButtons, ...operatorButtons];

const updateDisplay = (value) => {
  displayInput.value = value;
 
};

const showError = (msg) => {
  displayInput.value = msg || 'Error';
  displayInput.classList.add('error');
  displayExpression.innerHTML = '&nbsp;';
  currentExpression = '';
  isResultDisplayed = false;
}

const appendValue = (value) => {
     displayInput.classList.remove("error");
  if (isResultDisplayed) {
    const isOperator = ["+", "-", "*", "/"].includes(value);
    if (!isOperator) {
      currentExpression = "";
      displayExpression.innerHTML = "&nbsp;";
    }
    isResultDisplayed = false;
  }

  const lastChar = currentExpression.slice(-1);
  const isOperator = ["+", "-", "*", "/"].includes(value);
  const isLastOp = ["+", "-", "*", "/"].includes(lastChar);

  if (isOperator && isLastOp) {
    currentExpression = currentExpression.slice(0, -1);
  }

  currentExpression += value;
  updateDisplay(currentExpression);
};

const appendDot = () => {
  if (isResultDisplayed) {
    currentExpression = "0";
    isResultDisplayed = false;
    displayExpression.innerHTML = "&nbsp;";
  }

  const partsOfExpression = currentExpression.split(/[\+\-\*\/]/);
  const lastPart = partsOfExpression[partsOfExpression.length - 1];

  if (lastPart.includes(".")) return;

  if (
    currentExpression === "" ||
    ["+", "-", "*", "/"].includes(currentExpression.slice(-1))
  ) {
    currentExpression += "0";
  }
  currentExpression += ".";
  updateDisplay(currentExpression);
};

const clearAll = () => {
  currentExpression = "";
  isResultDisplayed = false;
  displayExpression.innerHTML = "&nbsp;";
  updateDisplay("");
  displayInput.placeholder = "0";
  displayInput.classList.remove("error");
};

const deleteLast = () => {
  if (isResultDisplayed) {
    clearAll();
    return;
  }
  currentExpression = currentExpression.slice(0, -1);
  updateDisplay(currentExpression);
};

const percentage = () => {
  if (currentExpression === "") return;
  const partsOfExpression = currentExpression.split(/[\+\-\*\/]/);
  const lastPart = partsOfExpression[partsOfExpression.length - 1];

  const num = parseFloat(lastPart);
  if (isNaN(num)) return;

  const percentageValue = num / 100;

  currentExpression =
    currentExpression.slice(0, currentExpression.length - lastPart.length) +
    percentageValue;
  updateDisplay(currentExpression);
  isResultDisplayed = false;
};

allButtons.forEach((button) => {
  button.addEventListener("click", () => {
    appendValue(button.dataset.value);
  });
});

const calculate = () => {
  if (currentExpression === "") return;

  let cpyExpression = currentExpression;

  if (/[\+\-\*\/]$/.test(cpyExpression)) {
    cpyExpression = cpyExpression.slice(0, -1);
  }

  let result = Function('"use strict"; return (' + cpyExpression + ")")();

  if (!isFinite(result)) {
    showError("Cannot divide by 0");
    return;
  }

  result = parseFloat(result.toPrecision(12));

  displayExpression.textContent = cpyExpression + " =";
  currentExpression = String(result);
  updateDisplay(currentExpression);
  isResultDisplayed = true;
};

const square = () => {
  if (currentExpression === '') return;

  if (isNaN(currentExpression)) {
    showError("Only single number allowed");
    return;
  }

  const num = parseFloat(currentExpression);

  let result = num * num;
  result = parseFloat(result.toPrecision(12));

  displayExpression.textContent = `(${num})² =`;
  currentExpression = String(result);
  updateDisplay(currentExpression);
  isResultDisplayed = true;
};

const cube = () => {
     if (currentExpression === '') return;

  if (isNaN(currentExpression)) {
    showError("Only single number allowed");
    return;
  }

  const num = parseFloat(currentExpression);

  let result = num * num * num;
  result = parseFloat(result.toPrecision(12));

  displayExpression.textContent = `(${num})² =`;
  currentExpression = String(result);
  updateDisplay(currentExpression);
  isResultDisplayed = true;
}
dotButton.addEventListener("click", appendDot);

clearAllButton.addEventListener("click", clearAll);

deleteLastButton.addEventListener("click", deleteLast);

percentageButton.addEventListener("click", percentage);

calculateButton.addEventListener("click",calculate);

squareButton.addEventListener("click",square);

cubeButton.addEventListener("click",cube);

