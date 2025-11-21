// 計算ロジック（テスト可能な純粋関数）
function multiplyByFour(value) {
    if (value === null || value === undefined || value === '') {
        return null;
    }
    const numValue = parseFloat(value);
    if (isNaN(numValue)) {
        return null;
    }
    return numValue * 4;
}

// DOM操作を含む関数
function calculate() {
    const input = document.getElementById('numberInput');
    const resultDiv = document.getElementById('result');
    
    if (!input || !resultDiv) {
        return;
    }
    
    const value = parseFloat(input.value);
    
    if (isNaN(value)) {
        resultDiv.textContent = '数値を入力してください';
        return;
    }
    
    const result = multiplyByFour(value);
    resultDiv.textContent = result;
}

// Node.js環境でテスト可能にするため、モジュールとしてエクスポート
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { multiplyByFour, calculate };
}

