let display = document.getElementById('display');
let currentInput = '';

function appendNumber(number) {
    currentInput += number;
    display.textContent = currentInput;
}

function appendOperator(operator) {
    currentInput += ' ' + operator + ' ';
    display.textContent = currentInput;
}

function clearDisplay() {
    currentInput = '';
    display.textContent = '0';
}

////////////////////////////////////////////////////////////////////////
// ✅ ADD THE DELETE FUNCTION RIGHT HERE
////////////////////////////////////////////////////////////////////////

function deleteLast() {
    currentInput = currentInput.slice(0, -1); // remove last character

    if (currentInput === "") {
        display.textContent = "0";
    } else {
        display.textContent = currentInput;
    }
}

////////////////////////////////////////////////////////////////////////

function calculate() {
    try {
        let result = eval(currentInput);
        display.textContent = result;
        currentInput = result.toString();
    } catch (error) {
        display.textContent = 'Error';
        currentInput = '';
    }
}
