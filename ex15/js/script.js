// Bài 15 - Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

const exprEl = document.getElementById('expression');
const resultEl = document.getElementById('result');
const keypad = document.getElementById('keypad');

let currentExpr = '';
let justEvaluated = false;

const OPERATORS = ['+', '−', '×', '÷', '%'];

function updateDisplay(exprText, resText) {
    exprEl.textContent = exprText || '0';
    resultEl.textContent = resText;
}

function appendValue(val) {
    if (justEvaluated) {
        if (OPERATORS.includes(val)) {
            currentExpr = resultEl.textContent === 'Lỗi' ? '' : resultEl.textContent;
        } else {
            currentExpr = '';
        }
        justEvaluated = false;
    }

    const lastChar = currentExpr.slice(-1);
    if (OPERATORS.includes(val) && OPERATORS.includes(lastChar)) {
        currentExpr = currentExpr.slice(0, -1) + val;
    } else {
        currentExpr += val;
    }

    updateDisplay(currentExpr, currentExpr || '0');
}

function toggleParenthesis() {
    if (justEvaluated) {
        currentExpr = '';
        justEvaluated = false;
    }
    const openCount = (currentExpr.match(/\(/g) || []).length;
    const closeCount = (currentExpr.match(/\)/g) || []).length;
    const lastChar = currentExpr.slice(-1);

    if (openCount > closeCount && lastChar && !OPERATORS.includes(lastChar) && lastChar !== '(') {
        currentExpr += ')';
    } else {
        currentExpr += '(';
    }
    updateDisplay(currentExpr, currentExpr || '0');
}

function clearAll() {
    currentExpr = '';
    justEvaluated = false;
    updateDisplay('', '0');
}

function evaluateExpression() {
    if (!currentExpr.trim()) {
        return;
    }

    // Chuyển ký hiệu hiển thị sang toán tử JS hợp lệ
    const jsExpr = currentExpr
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/−/g, '-')
        .replace(/%/g, '/100');

    // Chỉ cho phép số, dấu chấm, ngoặc và toán tử cơ bản
    if (!/^[0-9+\-*/().\s]+$/.test(jsExpr)) {
        updateDisplay(currentExpr, 'Lỗi');
        justEvaluated = true;
        return;
    }

    try {
        const value = Function('"use strict"; return (' + jsExpr + ')')();
        if (!Number.isFinite(value)) {
            updateDisplay(currentExpr, 'Lỗi');
        } else {
            const rounded = Math.round(value * 1e10) / 1e10;
            updateDisplay(currentExpr, String(rounded));
        }
    } catch (err) {
        updateDisplay(currentExpr, 'Lỗi');
    }

    justEvaluated = true;
}

keypad.addEventListener('click', function (event) {
    const btn = event.target.closest('button');
    if (!btn) {
        return;
    }

    const action = btn.getAttribute('data-action');
    const value = btn.getAttribute('data-value');

    if (action === 'clear') {
        clearAll();
    } else if (action === 'paren') {
        toggleParenthesis();
    } else if (action === 'equal') {
        evaluateExpression();
    } else if (value) {
        appendValue(value);
    }
});

// Hỗ trợ gõ trực tiếp từ bàn phím vật lý
document.addEventListener('keydown', function (event) {
    const key = event.key;
    if (/^[0-9.]$/.test(key)) {
        appendValue(key);
    } else if (key === '+') {
        appendValue('+');
    } else if (key === '-') {
        appendValue('−');
    } else if (key === '*') {
        appendValue('×');
    } else if (key === '/') {
        event.preventDefault();
        appendValue('÷');
    } else if (key === '%') {
        appendValue('%');
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        evaluateExpression();
    } else if (key === 'Escape' || key.toLowerCase() === 'c') {
        clearAll();
    } else if (key === 'Backspace' && !justEvaluated) {
        currentExpr = currentExpr.slice(0, -1);
        updateDisplay(currentExpr, currentExpr || '0');
    }
});
