const resultInput = document.getElementById('result');
let currentInput = '';

function appendNumber(number) {
    currentInput += number;
    resultInput.value = currentInput;
}

function appendOperator(operator) {
    if (currentInput !== '' && !isOperator(currentInput.slice(-1))) {
        currentInput += operator;
        resultInput.value = currentInput;
    }
}

function clearResult() {
    currentInput = '';
    resultInput.value = '';
}

function deleteLastChar() {
    currentInput = currentInput.slice(0, -1);
    resultInput.value = currentInput;
}

function calculateResult() {
    try {
        const result = eval(currentInput);
        resultInput.value = result;
        currentInput = result.toString();
    } catch (error) {
        resultInput.value = 'Error';
    }
}

function isOperator(char) {
    return ['+', '-', '*', '/', '%'].includes(char);
}
