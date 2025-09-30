// Seleção dos elementos do visor
const resultDisplay = document.getElementById("result");
const operationDisplay = document.getElementById("operation");

let currentInput = "0"; // Número atual
let operation = ""; // Operação
let resetNext = false;

  // Atualiza o visor com os valores atuais
function updateDisplay() {
  resultDisplay.textContent = currentInput;
  operationDisplay.textContent = operation;
}
  // Reseta tudo (C)
function clearAll() {
  currentInput = "0";
  operation = "";
  resetNext = false;
  updateDisplay();
}
  // Limpa apenas o número atual (CE)
function clearEntry() {
  currentInput = "0";
  updateDisplay();
}
 // Remove último dígito (⌫)
function backspace() {
  currentInput = currentInput.slice(0, -1) || "0";
  updateDisplay();
}
//  Inverte o sinal
function invertSign() {
  currentInput = (parseFloat(currentInput.replace(",", ".")) * -1).toString().replace(".", ",");
  updateDisplay();
}
 // Adiciona número ou vírgula
function addNumber(num) {
  if (resetNext) {
    currentInput = num;
    resetNext = false;
  } else {
    if (currentInput === "0" && num !== ",") {
      currentInput = num;
    } else {
      currentInput += num;
    }
  }
  updateDisplay();
}
 // Converte o valor atual em porcentagem
function addPercentage() {
  currentInput = (parseFloat(currentInput.replace(",", ".")) / 100).toString().replace(".", ",");
  updateDisplay();
}

// logica calculos

function calculateExpression(exprArray) {
  //expressão matemática em um array
  let result = parseFloat(exprArray[0]);

  for (let i = 1; i < exprArray.length; i += 2) {
    let operator = exprArray[i];
    let nextNumber = parseFloat(exprArray[i + 1]);

    if (isNaN(nextNumber)) throw "Erro";

    switch (operator) {
      case "+":
        result += nextNumber;
        break;
      case "-":
        result -= nextNumber;
        break;
      case "*":
        result *= nextNumber;
        break;
      case "/":
        if (nextNumber === 0) throw "Erro";
        result /= nextNumber;
        break;
    }
  }

  return result;
}
// Finaliza a operação com botão apertado (=)
function calculate() {
  try {
    let exprArray = (operation + currentInput)
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/,/g, ".")
      .trim()
      .split(" ");

    let result = calculateExpression(exprArray);
    currentInput = result.toString().replace(".", ",");
    operation = "";
    resetNext = true;
  } catch (e) {
    currentInput = e.toString();
    operation = "";
    resetNext = true;
  }
  updateDisplay();
}
// Adiciona um operador ou calcula o resultado parcial
function addOperator(op) {
  if (operation && !resetNext) {
    try {
      let exprArray = (operation + currentInput)
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/,/g, ".")
        .trim()
        .split(" ");
      let result = calculateExpression(exprArray);
      currentInput = result.toString().replace(".", ",");
      operation = currentInput + " " + op + " ";
      resetNext = true;
    } catch {
      currentInput = "Erro";
      operation = "";
      resetNext = true;
    }
    // Inicia uma nova operação
  } else {
    operation = currentInput + " " + op + " ";
    resetNext = true;
  }
  updateDisplay();
}

// Ações dos botões para suas funções

const actions = {
  "CE": clearEntry,
  "C": clearAll,
  "backspace": backspace,
  "+/-": invertSign,
  "=": calculate,
  ",": () => {
    if (!currentInput.includes(",")) addNumber(",");
  },
  "%": addPercentage,
  "+": addOperator,
  "-": addOperator,
  "*": addOperator,
  "/": addOperator
};
// Adiciona um evento de clique a cada botão da calculadora
document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const action = btn.dataset.action;
    const text = btn.textContent;
// Se o botão tiver uma ação definida, a função é chamada
    if (actions[action]) {
      actions[action](action);
       // Se não yiver uma ação, é um botão de número
    } else if (!action) {
      addNumber(text);
    }
  });
});

// botão no teclado.
document.addEventListener("keydown", (e) => {
  if (!isNaN(e.key)) {
    addNumber(e.key);
    // Se a tecla corresponder a uma ação, chama a função é chamada
  } else if (actions[e.key]) {
    actions[e.key](e.key);
  } else if (e.key === "Enter" || e.key === "=") {
    calculate();
  } else if (e.key === "Escape") {
    clearAll();
  } else if (e.key === "Backspace") {
    backspace();
  } else if (e.key === ",") {
    if (!currentInput.includes(",")) addNumber(",");
  }
});

updateDisplay();