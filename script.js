let expression = "";

function updateExpression(newChar) {
    // Get the expression input field
    const expressionField = document.querySelector('#expression');

    // Based on what the user would click on the calculator
    // The function will take in its input char
    if (!isNaN(Number(newChar)) || expression.length === 0) {
        expression += newChar; // If it is a number, append without space
    } else {
        expression += (` ${newChar} `); // If it is an operand, add spaces for string splitting
    }
    // Display
    expressionField.value += newChar;
}

function calculate() {
    // Get the expression input field
    const expressionField = document.querySelector('#expression');

    let numStack = []; // Stack of numbers
    let operandStack = []; // Stack of operands
    
    let expressionArray = expression.split(" "); // Expression as a string array

    console.log(expressionArray);

    let curChar = expressionArray.length - 1; // Current character in the array

    while (curChar >= 0) {
        console.log(`Current character = ${expressionArray[curChar]}`);
        if (!isNaN(Number(expressionArray[curChar]))) {
            // If the character is a number, then convert from string to integer
            // and append to numStack
            numStack.push(Number.parseInt(expressionArray[curChar]));
            console.log(`Pushed numStack: ${numStack}`);
            curChar--;
        } else {
            // If the character is an operand
            // If we encounter multiplication or division
            if (expressionArray[curChar] === "*" || expressionArray[curChar] === "/") {
                // Until we encounter subtraction or division or reached the end
                while ((expressionArray[curChar] !== '+' && expressionArray[curChar] !== '-') && curChar >= 0) {
                    if (!isNaN(Number(expressionArray[curChar]))) {
                        // If it is a number, push to numStack
                        numStack.push(Number.parseInt(expressionArray[curChar]));
                        console.log(`Pushed numStack: ${numStack}`);
                    } else {
                        // If it is an operand, push to operandStack
                        operandStack.push(expressionArray[curChar]);
                        console.log(`Pushed operandStack: ${operandStack}`);
                    }
                    curChar--;
                }

                // Calculate the multiplications and/or divisions
                // Until there is no more operand in the stack and we didn't encounter plus or minus in stack
                while (operandStack.length !== 0 && (operandStack[operandStack.length - 1] !== '+' && operandStack[operandStack.length - 1] !== '-')) {
                    // Pop out the numbers and operand
                    let a = numStack.pop();
                    let b = numStack.pop();
                    let operand = operandStack.pop();

                    let res = 0; // Calculated result

                    if (operand === '*') {
                        res = a * b; // Multiplication
                    } else {
                        res = a / b; // Division
                    }
                    console.log(`${a} ${operand} ${b} = ${res}`);

                    numStack.push(res); // Push the result to numStack for later calculations
                }
                if (curChar >= 0){
                    // Push in the leftover plus or minus operand
                    operandStack.push(expressionArray[curChar]);
                    console.log(`Pushed operandStack: ${operandStack}`);
                    curChar--;
                }
            } else {
                // If it is plus or minus, push it to the operand stack
                operandStack.push(expressionArray[curChar]);
                console.log(`Pushed operandStack: ${operandStack}`);
                curChar--;
            }
        }
    }

    while (operandStack.length !== 0) {
        // Pop out the numbers and operand
        let a = numStack.pop();
        let b = numStack.pop();
        let operand = operandStack.pop();

        let res = 0; // Calculated result

        if (operand === '+') {
            res = a + b; // Addition
        } else {
            res = a - b; // Subtraction
        }
        console.log(`${a} ${operand} ${b} = ${res}`);

        numStack.push(res);
    }
    expression = numStack[numStack.length - 1];
    expressionField.value = numStack[numStack.length - 1];
}

function clearExpression() {
    // Get the expression input field
    const expressionField = document.querySelector('#expression');

    expression = "";
    expressionField.value = "";
}