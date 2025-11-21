const { multiplyByFour, calculate } = require('../public/js/calculate');

describe('multiplyByFour', () => {
  test('正の数を4倍する', () => {
    expect(multiplyByFour(5)).toBe(20);
    expect(multiplyByFour(10)).toBe(40);
    expect(multiplyByFour(0.5)).toBe(2);
  });

  test('負の数を4倍する', () => {
    expect(multiplyByFour(-5)).toBe(-20);
    expect(multiplyByFour(-10)).toBe(-40);
  });

  test('ゼロを4倍する', () => {
    expect(multiplyByFour(0)).toBe(0);
  });

  test('文字列の数値を4倍する', () => {
    expect(multiplyByFour('5')).toBe(20);
    expect(multiplyByFour('10')).toBe(40);
  });

  test('無効な値の場合はnullを返す', () => {
    expect(multiplyByFour(NaN)).toBeNull();
    expect(multiplyByFour(null)).toBeNull();
    expect(multiplyByFour(undefined)).toBeNull();
    expect(multiplyByFour('abc')).toBeNull();
    expect(multiplyByFour('')).toBeNull();
  });
});

describe('calculate', () => {
  beforeEach(() => {
    // DOMをセットアップ
    document.body.innerHTML = `
      <input type="number" id="numberInput" placeholder="数値を入力">
      <div id="result"></div>
    `;
  });

  afterEach(() => {
    // DOMをクリーンアップ
    document.body.innerHTML = '';
  });

  test('有効な数値を入力した場合、4倍した値を表示する', () => {
    const input = document.getElementById('numberInput');
    const resultDiv = document.getElementById('result');

    input.value = '5';
    calculate();

    expect(resultDiv.textContent).toBe('20');
  });

  test('負の数を入力した場合、4倍した値を表示する', () => {
    const input = document.getElementById('numberInput');
    const resultDiv = document.getElementById('result');

    input.value = '-10';
    calculate();

    expect(resultDiv.textContent).toBe('-40');
  });

  test('小数を入力した場合、4倍した値を表示する', () => {
    const input = document.getElementById('numberInput');
    const resultDiv = document.getElementById('result');

    input.value = '2.5';
    calculate();

    expect(resultDiv.textContent).toBe('10');
  });

  test('無効な値を入力した場合、エラーメッセージを表示する', () => {
    const input = document.getElementById('numberInput');
    const resultDiv = document.getElementById('result');

    input.value = 'abc';
    calculate();

    expect(resultDiv.textContent).toBe('数値を入力してください');
  });

  test('空の値を入力した場合、エラーメッセージを表示する', () => {
    const input = document.getElementById('numberInput');
    const resultDiv = document.getElementById('result');

    input.value = '';
    calculate();

    expect(resultDiv.textContent).toBe('数値を入力してください');
  });

  test('ゼロを入力した場合、0を表示する', () => {
    const input = document.getElementById('numberInput');
    const resultDiv = document.getElementById('result');

    input.value = '0';
    calculate();

    expect(resultDiv.textContent).toBe('0');
  });
});

