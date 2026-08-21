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
console.log("The Greatest Common Divisor (GCD):", output3);



// 04. Calculate the Least Common Multiple (LCM)

function findLCM(a, b) {
    let gcd = findGCD(a, b);

    return (a * b) / gcd;
}

function findGCD(a, b) {
    while (b !== 0) {
        let remainder = a % b;

        a = b;
        b = remainder;
    }

    return a;
}
const output4 =findLCM(12,18)
console.log("The Least Common Multiple (LCM):", output4); 





// 05. Check if a Number is Prime

function isPrime(num) {
    if (num < 2) {
        return false;
    }
    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}

const output5 = isPrime(29);
console.log("Prime Number:", output5); 



// // // 06. Merge Two Sorted Arrays into One Sorted Array

// function mergeSortedArrays(arr1, arr2) {
//     const merged = [];
//     let i = 0; 
//     let j = 0; 

//     while (i < arr1.length && j < arr2.length) {
//         if (arr1[i] <= arr2[j]) {
//             merged.push(arr1[i]);
//             i++; 
//         } else {
//             merged.push(arr2[j]);
//             j++; 
//         }
//     }

//     while (i < arr1.length) {
//         merged.push(arr1[i]);
//         i++;
//     }

//     while (j < arr2.length) {
//         merged.push(arr2[j]);
//         j++;
//     }

//     return merged;
// }

// const output6 = mergeSortedArrays([1, 3, 5], [2, 4, 6])
// console.log("Merge Two Sorted Arrays into One Sorted Array:", output6); 




// // 07. Find the Median of an Unsorted Array

// function findMedian(nums) {
//     nums.sort((a, b) => a - b);

//     let middle = Math.floor(nums.length / 2);

//     if (nums.length % 2 !== 0) {
//         return nums[middle];
//     } else {
//         return (nums[middle - 1] + nums[middle]) / 2;
//     }
// }

// const output7 = findMedian([7, 1, 3, 4, 9])
// console.log("The Median of an Unsorted Array:", output7); 



// // 08. Find the Second Largest Number in an Array

// function findSecondLargest(nums) {
//     let largest = -Infinity;
//     let secondLargest = -Infinity;

//     for (let num of nums) {
//         if (num > largest) {
//             secondLargest = largest;
//             largest = num;
//         } else if (num > secondLargest && num !== largest) {
//             secondLargest = num;
//         }
//     }
//     if (secondLargest === -Infinity) {
//         return null;
//     }
//     return secondLargest;
// }

// const output8 = findSecondLargest([10, 20, 4, 45, 99, 99])
// console.log("The Second Largest Number in an Array:", output8); 


// // 09. Find Most Frequent Element (Mode) in an Array

// function findMode(arr) {
//     let frequency = {};
//     let maxCount = 0;
//     let mode = null;

//     for (let element of arr) {
//         if (frequency[element]) {
//             frequency[element]++;
//         } else {
//             frequency[element] = 1;
//         }

//         if (frequency[element] > maxCount) {
//             maxCount = frequency[element];
//             mode = element;
//         }
//     }

//     return mode;
// }

// const output9 = findMode([1, 3, 3, 2, 1, 3, 4])
// console.log("Most Frequent Element (Mode) in an Array:", output9); 



// // 10. Natural Sorting of Strings with Embedded Numbers

// function naturalSort(arr) {
//     return arr.sort((a, b) => {
//         return a.localeCompare(b, undefined, {
//             numeric: true
//         });
//     });
// }

// const output10 = naturalSort([ "file10.txt","file2.txt","file1.txt"])
// console.log("Natural Sorting of Strings with Embedded Numbers:", output10);