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
