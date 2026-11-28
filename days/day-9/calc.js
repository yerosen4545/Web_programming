document.addEventListener('DOMContentLoaded', () => {
    const a = document.getElementById('a');
    const b = document.getElementById('b');
    const add = document.getElementById('add');
    const sub = document.getElementById('sub');
    const mul = document.getElementById('mul');
    const div = document.getElementById('div');
    const res = document.getElementById('result');

    const calculate = (operation) => {
        const num1 = parseFloat(a.value);
        const num2 = parseFloat(b.value);
        let result;

        if (Number.isNaN(num1) || Number.isNaN(num2)) {
            res.textContent = 'result: Enter two numbers';
            return;
        }

        switch (operation) {
            case 'add':
                result = num1 + num2;
                break;
            case 'sub':
                result = num1 - num2;
                break;
            case 'mul':
                result = num1 * num2;
                break;
            case 'div':
                if (num2 === 0) {
                    res.textContent = 'result: Cannot divide by zero';
                    return;
                }
                result = num1 / num2;
                break;
            default:
                return;
        }

        res.textContent = `result: ${result}`;
    };

    add.addEventListener('click', () => calculate('add'));
    sub.addEventListener('click', () => calculate('sub'));
    mul.addEventListener('click', () => calculate('mul'));
    div.addEventListener('click', () => calculate('div'));
});

