const display = document.getElementById('display');
const historyList = document.getElementById('history-list');
let history = JSON.parse(localStorage.getItem('calcHistory')) || [];

function appendToDisplay(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        const expression = display.value;
        if (!expression) return;
        
        let result = evaluateExpression(expression);
        
        addToHistory(expression, result);
        display.value = result;
    } catch (error) {
        display.value = 'Error';
        setTimeout(() => display.value = '', 1500);
    }
}

function evaluateExpression(expr) {
    expr = expr.replace(/\^/g, '**');
    expr = expr.replace(/sin\(/g, 'Math.sin(');
    expr = expr.replace(/cos\(/g, 'Math.cos(');
    expr = expr.replace(/tan\(/g, 'Math.tan(');
    expr = expr.replace(/log\(/g, 'Math.log10(');
    expr = expr.replace(/sqrt\(/g, 'Math.sqrt(');
    
    return eval(expr);
}

function addToHistory(expression, result) {
    const historyItem = { expression, result, timestamp: Date.now() };
    history.unshift(historyItem);
    
    if (history.length > 50) history.pop();
    
    localStorage.setItem('calcHistory', JSON.stringify(history));
    renderHistory();
}

function renderHistory() {
    historyList.innerHTML = '';
    history.forEach(item => {
        const div = document.createElement('div');
        div.className = 'history-item';
        div.innerHTML = `
            <div class="history-expression">${item.expression}</div>
            <div class="history-result">= ${item.result}</div>
        `;
        div.onclick = () => display.value = item.expression;
        historyList.appendChild(div);
    });
}

function clearHistory() {
    history = [];
    localStorage.removeItem('calcHistory');
    renderHistory();
}

document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9' || e.key === '.') {
        appendToDisplay(e.key);
    } else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        appendToDisplay(e.key);
    } else if (e.key === 'Enter') {
        e.preventDefault();
        calculate();
    } else if (e.key === 'Escape') {
        clearDisplay();
    } else if (e.key === 'Backspace') {
        e.preventDefault();
        deleteLast();
    } else if (e.key === '(' || e.key === ')') {
        appendToDisplay(e.key);
    }
});

renderHistory();
