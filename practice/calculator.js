function add (number1, number2){
    return number1 + number2;
}

function multiply (number1, number2){
    return number1 * number2;
}

function subtract (number1, number2){
    return number1 - number2;
}

function divide (number1, number2){
    if (number1 !== 0 && number2 !== 0) {
        return number1 / number2;
    }
    return "Cannot divide by zero"

}


function calculate (number1, operator, number2) {
    switch (operator) {
        case "+":
            return add(number1, number2)
        case "*":
            return multiply(number1, number2)
        case "-":
            return subtract(number1, number2)
        case "/":
            return divide(number1, number2)
        default:
            return "Unknown operator"
    }
}

console.log(calculate(10, '+', 5));    // 15
console.log(calculate(10, '-', 5));    // 5
console.log(calculate(10, '*', 5));    // 50
console.log(calculate(10, '/', 5));    // 2
console.log(calculate(10, '/', 0));    // Cannot divide by zero
console.log(calculate(10, '%', 5));    // Unknown operator
