// ==========================
// PART 1: FIZZ BUZZ
// ==========================

for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("Fizz Buzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }
}


// ==========================
// PART 2: PRIME TIME
// ==========================

let n = 4; // change this to test different numbers

while (true) {
    n++; // move to next number

    let isPrime = true;

    if (n <= 1) {
        isPrime = false;
    } else {
        for (let i = 2; i < n; i++) {
            if (n % i === 0) {
                isPrime = false;
                break;
            }
        }
    }

    if (isPrime) {
        console.log("Next prime:", n);
        break;
    }
}


// ==========================
// PART 3: FEELING LOOPY
// ==========================

let csv = `ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor's Assistant,26`;

let cell1 = "";
let cell2 = "";
let cell3 = "";
let cell4 = "";

let cellIndex = 0;

for (let i = 0; i < csv.length; i++) {
    let char = csv[i];

    if (char === ",") {
        cellIndex++;
    } else if (char === "\n") {
        console.log(cell1, cell2, cell3, cell4);

        // reset for next row
        cell1 = "";
        cell2 = "";
        cell3 = "";
        cell4 = "";
        cellIndex = 0;
    } else if (char !== "\r") {
        if (cellIndex === 0) {
            cell1 += char;
        } else if (cellIndex === 1) {
            cell2 += char;
        } else if (cellIndex === 2) {
            cell3 += char;
        } else if (cellIndex === 3) {
            cell4 += char;
        }
    }
}
// log last row (important)
console.log(cell1, cell2, cell3, cell4);