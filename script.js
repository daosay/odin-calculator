/*  Declare global variables for the first and last value and the operator of a calculation
    as well as a boolean variable for whether a value is a decimal number or not */

let firstValue = null;
let lastValue = null;
let operator = null;

/*  Create a variable for each button on the calculator, and map it to the matching
    HTML element in the DOM using its unique ID*/

const display = document.getElementById(`display`);
const btnAC = document.getElementById(`AC`);
const btnZero = document.getElementById(`zero`);
const btnOne = document.getElementById(`one`);
const btnTwo = document.getElementById(`two`);
const btnThree = document.getElementById(`three`);
const btnFour = document.getElementById(`four`);
const btnFive = document.getElementById(`five`);
const btnSix = document.getElementById(`six`);
const btnSeven = document.getElementById(`seven`);
const btnEight = document.getElementById(`eight`);
const btnNine = document.getElementById(`nine`);
const btnDecimal = document.getElementById(`decimal`);
const btnAdd = document.getElementById(`add`);
const btnSubtract = document.getElementById(`subtract`);
const btnMultiply = document.getElementById(`multiply`);
const btnDivide = document.getElementById(`divide`);
const btnSwitch = document.getElementById(`switch`);
const btnPercent = document.getElementById(`percent`);
const btnBackspace = document.getElementById('backspace');
const btnEquals = document.getElementById(`equals`);

/*  Add an eventListener to each of the button variables. Have it activate when the button
    is clicked, and call the appropriate function for the type of button it is */

/* btnAC.addEventListener(`click`, () => {processAC();});
btnZero.addEventListener(`click`, () => {processDigit(0);});
btnOne.addEventListener(`click`, () => {processDigit(1);});
btnTwo.addEventListener(`click`, () => {processDigit(2);});
btnThree.addEventListener(`click`, () => {processDigit(3);});
btnFour.addEventListener(`click`, () => {processDigit(4);});
btnFive.addEventListener(`click`, () => {processDigit(5);});
btnSix.addEventListener(`click`, () => {processDigit(6);});
btnSeven.addEventListener(`click`, () => {processDigit(7);});
btnEight.addEventListener(`click`, () => {processDigit(8);});
btnNine.addEventListener(`click`, () => {processDigit(9);});
btnDecimal.addEventListener(`click`, () => {processDecimal();});
btnAdd.addEventListener(`click`, () => {processOperator(`+`);});
btnSubtract.addEventListener(`click`, () => {processOperator(`-`);});
btnMultiply.addEventListener(`click`, () => {processOperator(`×`);});
btnDivide.addEventListener(`click`, () => {processOperator(`÷`);});
btnSwitch.addEventListener(`click`, () => {processSwitch();});
btnPercent.addEventListener(`click`, () => {processPercent();});
btnBackspace.addEventListener(`click`, () => {processBackspace();});
btnEquals.addEventListener(`click`, () => {processEquals();}); */

btnAC.addEventListener(`click`, () => {console.log("AC Button Pressed");});
btnZero.addEventListener(`click`, () => {displayValue(0);});
btnOne.addEventListener(`click`, () => {displayValue(1);});
btnTwo.addEventListener(`click`, () => {displayValue(2);});
btnThree.addEventListener(`click`, () => {displayValue(3);});
btnFour.addEventListener(`click`, () => {displayValue(4);});
btnFive.addEventListener(`click`, () => {displayValue(5);});
btnSix.addEventListener(`click`, () => {displayValue(6);});
btnSeven.addEventListener(`click`, () => {displayValue(7);});
btnEight.addEventListener(`click`, () => {displayValue(8);});
btnNine.addEventListener(`click`, () => {displayValue(9);});
btnDecimal.addEventListener(`click`, () => {console.log(". Button Pressed");});
btnAdd.addEventListener(`click`, () => {console.log("+ Button Pressed");});
btnSubtract.addEventListener(`click`, () => {console.log("- Button Pressed");});
btnMultiply.addEventListener(`click`, () => {console.log("× Button Pressed");});
btnDivide.addEventListener(`click`, () => {console.log("÷ Button Pressed");});
btnSwitch.addEventListener(`click`, () => {console.log("+/- Button Pressed");});
btnPercent.addEventListener(`click`, () => {console.log("% Button Pressed");});
btnBackspace.addEventListener(`click`, () => {console.log("⌫ Button Pressed");});
btnEquals.addEventListener(`click`, () => {console.log("= Button Pressed");});

function displayValue(num) {
    display.textContent = ``;
    display.textContent = num;
}