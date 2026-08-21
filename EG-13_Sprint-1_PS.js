// 01. Check if a Year is a Leap Year

function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

const output1 = isLeapYear(2000);
console.log(output1);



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
console.log(output2);