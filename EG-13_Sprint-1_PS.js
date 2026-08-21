// 01. Check if a Year is a Leap Year

function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);

}

let output = isLeapYear(2000);
console.log(output);