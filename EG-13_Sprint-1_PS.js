// 01. Check if a Year is a Leap Year

function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}
const output1 = isLeapYear(2000);
console.log("Leap Year:", output1);



// 02. Generate Fibonacci Sequence Up to N Terms

function generateFibonacci(n) {
    let result = [];

    if (n <= 0) {
        return result;
    }

    result.push(0);

    if (n === 1) {
        return result;
    }

    result.push(1);

    for (let i = 2; i < n; i++) {
        let next = result[i - 1] + result[i - 2];
        result.push(next);
    }
    return result;
}
const output2 = generateFibonacci(7);
console.log("Generate Fibonacci:", output2);





// 03. Calculate the Greatest Common Divisor (GCD)

function findGCD(a, b) {
    while (b !== 0) {
        let remainder = a % b;

        a = b;
        b = remainder;
    }

    return a;
}
const output3 = findGCD(48, 18);
console.log("Greatest Common Divisor (GCD):", output3);



// // 04. Calculate the Least Common Multiple (LCM)

// function findLCM(a, b) {
//     let gcd = findGCD(a, b);

//     return (a * b) / gcd;
// }

// function findGCD(a, b) {
//     while (b !== 0) {
//         let remainder = a % b;

//         a = b;
//         b = remainder;
//     }

//     return a;
// }
// console.log(findLCM(12, 18)); // 36





// // 05. Check if a Number is Prime

// function isPrime(num) {
//     if (num < 2) {
//         return false;
//     }

//     for (let i = 2; i < num; i++) {
//         if (num % i === 0) {
//             return false;
//         }
//     }

//     return true;
// }

// console.log(isPrime(29)); 