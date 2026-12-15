/*  Declare global variables for the first and last value and the operator of a calculation
    as well as a boolean variable for whether a value is a decimal number or not */

let firstValue = ``;
let lastValue = ``;
let answer = ``;
let operator = null;
let firstValueIsDecimal = false;
let lastValueIsDecimal = false;
let lastButtonPressed;

const buttonsGrid = document.querySelector(`.container`);
const display = document.querySelector(`.display`);

buttonsGrid.addEventListener(`click`, (event) => {
    const button = event.target.closest(`button`);
    if (!button) return;

    if (button.dataset.number) {
        console.log(`Clicked ${button.dataset.number}`);
        processDigit(button.dataset.number);
    }

    else if (button.dataset.operator) {
        console.log(`Clicked ${button.dataset.operator}`);
        processOperator(button.dataset.operator);
    }

    else if (button.dataset.action === 'AC') {
        console.log(`Clicked ${button.dataset.action}`);
        processAC();
    }

    else if (button.dataset.action === `backspace`) {
        console.log(`Clicked ${button.dataset.action}`);
        processBackspace();
    }

    else if (button.dataset.action === `decimal`) {
        console.log(`Clicked ${button.dataset.action}`);
        processDecimal();
    }

    else if (button.dataset.action === `equals`) {
        console.log(`Clicked ${button.dataset.action}`);
        processEquals();
    }

    lastButtonPressed = button;
});

function formatAnswer(num) {
  if (!isFinite(num)) return 'Error'; // Handles division by zero (Infinity/NaN)

  // 1. If the integer part is over 10 digits (or too tiny), use scientific notation
  if (Math.abs(num) >= 1e10 || (Math.abs(num) > 0 && Math.abs(num) < 1e-9)) {
    return num.toExponential(5); // Keeps total length around 10 characters (e.g., "1.23457e+10")
  }

  // 2. Otherwise, round to 10 significant digits and strip trailing zeros
  return Number(num.toPrecision(10)).toString();
}

function calculate(str1, operation, str2) {
    let num1 = Number(str1);
    let num2 = Number(str2);

    console.log(str1, num1, operation, str2, num2);

    switch(operation) {
        case '+':  return formatAnswer(num1 + num2);
        case '-':  return formatAnswer(num1 - num2);
        case `*`:  return formatAnswer(num1 * num2);
        case `/`:  return formatAnswer(num1 / num2);
        }
}

function displayValue(value) {
    display.textContent = value;
}

function processAC() {
    firstValue = ``;
    console.log(`firstValue = ${firstValue}`);
    
    operator = null;
    console.log(`Operator = ${operator}`);
    
    lastValue = ``;
    console.log(`lastValue = ${lastValue}`);

    answer = ``;
    console.log(`answer = ${answer}`);

    firstValueIsDecimal = false;
    console.log(`firstValueIsDecimal = ${firstValueIsDecimal}`);
    
    lastValueIsDecimal = false; 
    console.log(`lastValueIsDecimal = ${lastValueIsDecimal}`);
    
    displayValue(`0`);
}

function processBackspace() {
    if(operator === null) {
        if(firstValue !== 0) {
            firstValue = firstValue.slice(0, -1);
            console.log(`firstValue = ${firstValue}`);
            if(firstValue === ``) firstValue = `0`;
            displayValue(firstValue);
        }
    }   

    if(operator !== null) {
        if(lastValue !== 0) {
            lastValue = lastValue.slice(0, -1);
            console.log(`lastValue = ${lastValue}`);
            if(lastValue === ``) lastValue = `0`;
            displayValue(lastValue);
        }
    }

    
}

 function processDecimal() {
    switch(true) {

    case operator === null && firstValueIsDecimal === false:
        firstValueIsDecimal = true;
        console.log(`firstValueIsDecimal = ${firstValueIsDecimal}`);
        
        firstValue += `.`;
        console.log(`firstValue = ${firstValue}`);
        
        displayValue(firstValue);
        break;

    case operator === null && firstValueIsDecimal === true:
        console.log("firstValue already has a .");
        break;

    case operator !== null && lastValueIsDecimal === false:
        lastValueIsDecimal = true;
        console.log(`lastValueIsDecimal = ${lastValueIsDecimal}`);
        
        lastValue += `.`;
        console.log(`lastValue = ${lastValue}`);
        
        displayValue(lastValue);
        break;

    case operator !== null && lastValueIsDecimal === true:
        console.log("lastValue already has a .");
        break;
    }
}

function processDigit(digit) {
    
    if(operator !== null && lastValue !== `` && answer !== ``) {
        firstValue = digit;
        console.log(`firstValue = ${firstValue}`);
    
        operator = null;
        console.log(`Operator = ${operator}`);

        lastValue = ``;
        console.log(`lastValue = ${lastValue}`);

        answer = ``;
        console.log(`answer = ${answer}`);

        displayValue(firstValue);

    }
    
    else {
        if(operator === null) {
            if(firstValue.length < 10) {
                if(firstValue === `0`)
                    firstValue = digit;
                else
                    firstValue += digit;
                console.log(`firstValue = ${firstValue}`);
                displayValue(firstValue);
            }
        }

        if(operator !== null) {
            if(lastValue.length < 10) {
                if(lastValue === `0`)
                    lastValue = digit;
                else
                    lastValue += digit;
                console.log(`lastValue = ${lastValue}`);
                displayValue(lastValue);
            }
        }
    }
}

function processEquals() {
    if(operator === `/` && lastValue === `0`) {
        lastValue = ``;
        displayValue("ERROR!");
    }
    
    else if(operator !== `` && lastValue !== ``) {
        answer = calculate(firstValue, operator, lastValue);
        console.log(`answer = ${answer}`);
        displayValue(answer);
    }
}

function processOperator(currentOperator) {
    
    if(operator === null) {
        operator = currentOperator;
        console.log(`Operator = ${operator}`);
    }

    // 1 + 
    if(operator !== null && lastValue === ``) {
        operator = currentOperator;
        console.log(`Operator = ${operator}`);
    }

    if(operator !== null && lastValue !== `` && answer === '') {
        firstValue = calculate(firstValue, operator, lastValue);
        console.log(`firstValue = ${firstValue}`);
        
        operator = currentOperator;
        console.log(`operator = ${operator}`);
                
        lastValue = ``;
        console.log(`lastValue = ${lastValue}`);
        
        lastValueIsDecimal = false;
        console.log(`lastValueIsDecimal = ${lastValueIsDecimal}`);

        displayValue(firstValue);
    }

    if(operator !== null && lastValue !== '' && answer !== '') {
        firstValue = answer;
        console.log(`firstValue = ${firstValue}`);

        if(Number.isInteger(Number(firstValue))) {
            firstValueIsDecimal = false;
            console.log(`firstValueIsDecimal = ${firstValueIsDecimal}`);
        }

        else {
            firstValueIsDecimal = true;
            console.log(`firstValueisDecimal = ${firstValueIsDecimal}`);
        }

        operator = currentOperator;
        console.log(`operator = ${operator}`);

        lastValue = ``;
        console.log(`lastValue = ${lastValue}`);
        
        lastValueIsDecimal = false;
        console.log(`lastValueIsDecimal = ${lastValueIsDecimal}`);

        answer = ``;
        console.log(`answer = ${answer}`);

        displayValue(firstValue);
    }
}