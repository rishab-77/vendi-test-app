const display = document.querySelector('#display');
let currentInput = '0';
let previousInput = null;
let operator = null;

function updateDisplay() {
    display.innerText = currentInput.length > 9 ? currentInput.substring(0, 9) : currentInput;
}

document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-val');
        
        if (!isNaN(val) || val === '.') {
            if (currentInput === '0' && val !== '.') currentInput = val;
            else if (val === '.' && currentInput.includes('.')) return;
            else currentInput += val;
        } else if (val === 'C') {
            currentInput = '0';
            previousInput = null;
            operator = null;
        } else if (val === '±') {
            currentInput = (parseFloat(currentInput) * -1).toString();
        } else if (val === '%') {
            currentInput = (parseFloat(currentInput) / 100).toString();
        } else if (val === '=') {
            if (operator && previousInput !== null) {
                const prev = parseFloat(previousInput);
                const curr = parseFloat(currentInput);
                if (operator === '/' && curr === 0) {
                    currentInput = 'Error';
                } else {
                    currentInput = eval(`${prev}${operator}${curr}`).toString();
                }
                operator = null;
                previousInput = null;
            }
        } else {
            operator = val;
            previousInput = currentInput;
            currentInput = '0';
        }
        updateDisplay();
    });
});
