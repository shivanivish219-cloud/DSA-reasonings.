// question 1
// To find a first pair from a number array whose sum is zero using indexing
// [ -3, 2, 3, 4, -2, 5 ]
// [-3, 3]

function pairs(array) {
  let res = 0;

  for (let i = 0; i < array.length; i++) {
    for (let j = i + 1; j < array.length; j++) {
      if (array[i] + array[j] === res) {
        return [array[i], array[j]];
      }
    }
  }
  return null;
}

console.log(pairs([-3, 2, 3, 4, -2, 5]));

// question 2
// - To check ending of the string matches with given character/s using inbuilt function
// let str = "javascript";
// t
// true

function checkEnding(str, target) {
  // let str =  "javascript";
  // let char = "t";

  return str.endsWith(target);
}

console.log(checkEnding("javascript", "script")); // true
console.log(checkEnding("hello", "world")); // false

// question 3
// To check ending of the string with given character/s using custom implementation
// checkEnding("javascript", "script"); // true
// checkEnding("hello", "world");      // false
// checkEnding("hello", "lo");         // true

function checkEnding(str, target) {
  let start = str.length - target.length;

  for (let i = 0; i < target.length; i++) {
    if (target[i] !== str[start + i]) {
      return false;
    }
  }

  return true;
}

console.log(checkEnding("javascript", "script"));

// question4
// Print string n times in custom way using loops
// printString("Hello", 3);

function printString(str, n) {
  for (let i = 0; i < n; i++) {
    console.log(str);
  }
}

console.log(printString("Hello", 3));

// question 5
// Remove Duplicates from 2 arrays using Set method
// let arr1 = [1, 2, 3, 4];
// let arr2 = [3, 4, 5, 6];
// [1, 2, 3, 4, 5, 6]

function duplicate(arr1, arr2) {
  let numbers = [...arr1, ...arr2];

  let unique = new Set(numbers);
  let result = [...unique];

  console.log(result);
}

console.log(duplicate([1, 2, 3, 4], [3, 4, 5, 6]));

// question 6
// Print of all numbers from start to end given number
// printSeries(1, 4);

// // Output
// 1;
// 2;
// 3;
// 4;

function allNum(start, end) {
  // let output = 0;

  for (let i = start; i <= end; i++) {
    console.log(i);
  }
}

console.log(allNum(1, 4));

// question 7
// Reverse of a number
// 1234 4321

function reverse(num) {
  let output = 0;

  while (num > 0) {
    let digit = num % 10;
    // num = Math.floor(num / 10);
    output = output * 10 + digit;
    num = (num - digit) / 10;
  }

  return output;
}

console.log(reverse(1234));

// question 8
// To find the maximum repetation of the character in a string
// const input = "aaaabbaaccccccccccccccccccde";

// // Output
// {
//     character: 'c',
//     count: 18
// }

function repetation(num) {
  let count = 0;
  let max = {};

  for (let i = 0; i < num.length; num++) {
    if (max === num[i]) {
      num++;
    }

    return count;
  }
}

console.log(repetation("aaaabbaaccccccccccccccccccde"));
