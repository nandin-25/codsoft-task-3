function appendToDisplay(value) {
    const display = document.getElementById('display');
    if (display.value === 'Error') {
        display.value = '';
    }
    // Prevent multiple decimals in a single number chunk
    if (value === '.') {
        const parts = display.value.split(/[\+\-\*\/]/);
        const lastPart = parts[parts.length - 1];
        if (lastPart.includes('.')) {
            return;
        }
    }
    display.value += value;
}

function clearDisplay() {
    document.getElementById('display').value = '';
}

function backspace() {
    const display = document.getElementById('display');
    if (display.value === 'Error') {
        display.value = '';
    } else {
        display.value = display.value.slice(0, -1);
    }
}

function calculateResult() {
    const display = document.getElementById('display');
    if (!display.value.trim()) return;
    try {
        // Clean display value for eval: only allow math characters
        const sanitized = display.value.replace(/[^0-9\+\-\*\/\.]/g, '');
        const result = eval(sanitized);
        if (result === undefined || isNaN(result) || !isFinite(result)) {
            display.value = 'Error';
        } else {
            // Round to 8 decimal places if it's a decimal to avoid floating point precision issues (e.g. 0.1 + 0.2)
            display.value = Number(result.toFixed(8)).toString();
        }
    } catch (error) {
        display.value = 'Error';
    }
}

// Keyboard support
document.addEventListener('keydown', (event) => {
    const key = event.key;
    
    if (/[0-9]/.test(key)) {
        appendToDisplay(key);
        triggerButtonPress(key);
    } else if (['+', '-', '*', '/'].includes(key)) {
        appendToDisplay(key);
        triggerButtonPress(key);
    } else if (key === '.') {
        appendToDisplay('.');
        triggerButtonPress('.');
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculateResult();
        triggerButtonPress('=');
    } else if (key === 'Backspace') {
        event.preventDefault();
        backspace();
        triggerButtonPress('⌫');
    } else if (key === 'Escape') {
        event.preventDefault();
        clearDisplay();
        triggerButtonPress('C');
    }
});

// Trigger physical press animation
function triggerButtonPress(value) {
    const buttons = document.querySelectorAll('.buttons button');
    for (const btn of buttons) {
        if (btn.innerText === value) {
            btn.classList.add('active');
            setTimeout(() => btn.classList.remove('active'), 100);
            break;
        }
    }
}

// Prevent button focus issues after click (double triggering on Enter)
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.buttons button');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            btn.blur();
        });
    });
});