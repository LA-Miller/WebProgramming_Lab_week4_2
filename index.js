// Task 1
const task_1 = function() {
    let qty = prompt("Please enter a number: ");

    if(isNaN(qty)) {
        alert("Your input was not a number.");
        return;
    }

    let qtyAddress = document.querySelector("#qty");
    
    qtyAddress.innerHTML = `Quantity: ${qty}`;

    let percentageDec = prompt("Please enter a percentage in decimal format: ");

    if(isNaN(percentageDec)) {
        alert("Your input was not a number.");
        return;
    }

    let product = qty * percentageDec;
    let percentage = percentageDec * 100;

    let percentageAddress = document.querySelector("#task1Output");

    percentageAddress.innerHTML = `${percentage}% of Quantity, ${qty}, is ${product}: `;

}

// Task 2
const task_2 = function() {
    let gradeNum = prompt("Please enter your grade (0-100): ");

    if(isNaN(gradeNum) || gradeNum < 0 || gradeNum > 100) {
        alert("Your input was not a valid grade.");
        return;
    }

    let gradeLetterIf = "Z";

    if(gradeNum >= 91) {
        gradeLetterIf = "A";
    } else if(gradeNum >= 81) {
        gradeLetterIf = "B";
    } else if(gradeNum >= 71) {
        gradeLetterIf = "C";
    } else if(gradeNum >= 61) {
        gradeLetterIf = "D";
    } else {
        gradeLetterIf = "F";
    }

    let gradeLetterSwitch = "Z";
    switch(true) {
        case (gradeNum >= 91):
            gradeLetterSwitch = "A";
            break;
        case (gradeNum >= 81):
            gradeLetterSwitch = "B";
            break;
        case (gradeNum >= 71):
            gradeLetterSwitch = "C";
            break;
        case (gradeNum >= 61):
            gradeLetterSwitch = "D";
            break;
        default:
            gradeLetterSwitch = "F";
    }

    let outputAddress = document.querySelector("#task2Output");
    outputAddress.innerHTML = `Your grade is (a) ${gradeLetterIf} (if) and (b) ${gradeLetterSwitch} (switch).`;

}

// Task 3
const task_3 = function() {
    let profName = prompt("Please enter the punishing professor's name: ");

    let lineToWrite = prompt("Please enter the line to write:");

    let numOfTimes = prompt("Please enter the number of times to write the line:");

    if(isNaN(numOfTimes) || numOfTimes < 1) {
        alert("Your input was not a valid number.");
        return;
    }

    for(let i = 1; i <= numOfTimes; i++) {
        console.log(`${i}: ${lineToWrite}`);
    }
}

// Task 4
const task_4 = function() {
    let profName = prompt("Please enter the punishing professor's name: ");

    let lineToWrite = prompt("Please enter the line to write:");

    let numOfTimes = prompt("Please enter the number of times to write the line:");

    if(isNaN(numOfTimes) || numOfTimes < 1) {
        alert("Your input was not a valid number.");
        return;
    }

    let outputAddress = document.querySelector("#task4Output");
    let profNameAddress = document.querySelector("#task4_prof");
    profNameAddress.innerHTML = `Professor: ${profName}`;

    let i = 1;

    while(i <= numOfTimes) {
        outputAddress.innerHTML += `${i}: ${lineToWrite}<br>`;
        i++;
    }
}

// Task 5
const task_5 = ()=> {
    let profName = prompt("Please enter the punishing professor's name: ");

    let lineToWrite = prompt("Please enter the line to write:");

    let numOfTimes = prompt("Please enter the number of times to write the line:");

    if(isNaN(numOfTimes) || numOfTimes < 1) {
        alert("Your input was not a valid number.");
        return;
    }

    let outputAddress = document.querySelector("#task5Output");

    let profNameAddress = document.querySelector("#task5_prof");
    profNameAddress.innerHTML = `Professor: ${profName}`;

    let i = 1;

    do {
        outputAddress.innerHTML += `${i}: ${lineToWrite}<br>`;
        i++;
    } while(i <= numOfTimes);
}

// Task 6
const task_6 = ()=> {
    // Strategy 1: Nested for loops
    for (let factor1 = 1; factor1 <= 12; factor1++) {
        for (let factor2 = 1; factor2 <= 12; factor2++) {
            let product = factor1 * factor2;
            let strat1Address = document.querySelector("#task6_strat1");
            strat1Address.innerHTML += `${factor1} * ${factor2} = ${product}<br>`;
            
            if (factor2 === 12) {
                strat1Address.innerHTML += `----------------------------------------<br>`;
            }
        }
    }

    // Strategy 2: call function within a loop
    for(let factor1 = 1; factor1 <= 12; factor1++) {
        createTables(factor1);
    }

    // Strategy 3: call function with delimiter
    let delimiter = 10;

    for(let factor1 = 1; factor1 <= 12; factor1++) {
        createTablesWithDelimiter(factor1, delimiter);
    }

}

const createTables = (factor)=> {
    for(let factor2 = 1; factor2 <= 12; factor2++) {
        let product = factor * factor2;
        let strat2Address = document.querySelector("#task6_strat2");
        strat2Address.innerHTML += `${factor} * ${factor2} = ${product}<br>`;  

        if (factor2 === 12) {
            strat2Address.innerHTML += `----------------------------------------<br>`;
        }
    }

}

const createTablesWithDelimiter = (factor, delimiter)=> {
    for(let factor2 = 1; factor2 <= delimiter; factor2++) {``
        let product = factor * factor2;
        let strat3Address = document.querySelector("#task6_strat3");
        strat3Address.innerHTML += `${factor} * ${factor2} = ${product}<br>`;

        if (factor2 === delimiter) {
            strat3Address.innerHTML += `----------------------------------------<br>`;
        }
    }
}

/* Task 7:
a) Hoisting a function is the process of moving a function declaration to the top of its scope before it is executed.
This allows functions to be called before they are defined in the code.

b) Similarly, hoisting a variable is the process of moving a variable declaration to the top of its scope before it is executed.
This allows variables to be used before they are defined in the code.

*/

hoistThisFunction();

function hoistThisFunction() {
    console.log("This function has been hoisted.");
}

console.log(hoistThisVariable); // undefined
var hoistThisVariable = "This variable has been hoisted.";
console.log(hoistThisVariable); // "This variable has been hoisted."

/* 
The ECMA standards resolved hoisting by introducing the let and const keywords. 
These keywords do not allow hoisting, meaning that variables declared with let or const cannot be used before they are defined in the code. 
This helps to prevent errors and makes the code more predictable.
*/