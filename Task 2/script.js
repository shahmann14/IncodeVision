const buttons = document.querySelectorAll('button');
const result = document.getElementById('result');
const inputNumber = document.getElementById('inputNumber');
const clearButton = document.getElementById('clear');
let currentOperation = '';
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;
        if (value === '=') {
            try {
                result.value = eval(currentOperation);
            } catch {
                result.value = 'Error';
            }
            currentOperation = '';
        } else if (value === 'AC') {
            currentOperation = '';
            result.value = '';
        } else {
            currentOperation += value;
            result.value = currentOperation;
        }
    });
});
// Remove last character
document.querySelector('.remove').addEventListener('click', () => {
    currentOperation = currentOperation.slice(0, -1);
    result.value = currentOperation;
});

//Keyboard support
document.addEventListener('keydown', (event) => {
    const key = event.key;
    if ((key >= '0' && key <= '9') || ['+', '-', '*', '/'].includes(key)) {
        currentOperation += key;
        result.value = currentOperation;
    } else if (key === 'Enter') {
        try {
            result.value = eval(currentOperation);
        } catch {
            result.value = 'Error';
        }
        currentOperation = '';
    } else if (key === 'Backspace') {
        currentOperation = currentOperation.slice(0, -1);
        result.value = currentOperation;
    } else if (key === 'Escape') {
        currentOperation = '';
        result.value = '';
    }
});