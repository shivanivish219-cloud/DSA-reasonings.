// question 1
// Remove Duplicate characters from String
// removeDuplicate("programming");
// progamin

function removeDuplicate(input) {
  let word = "";

  for (let i = 0; i < input.length; i++) {
    let isDuplicate = false;

    for (let j = 0; j < word.length; j++) {
      if (input[i] === word[j]) {
        isDuplicate = true;
        break;
      }
    }
    if (isDuplicate === false) {
      word = word + input[i];
    }
  }
  return word;
}

console.log(removeDuplicate("programming"));

// question 2
// Remove Duplicate characters from array of element using filter
// let arr = [1, 2, 2, 3, 4, 4, 5];
// [1, 2, 3, 4, 5]

function removeDuplicate(arr) {
  //   let result = arr.filter((item, index) => {
  //     return arr.indexOf(item) === index;
  //   });

  let result = [];
  for (let i = 0; i < arr.length; i++) {
    let isDuplicate = false;

    for (let j = 0; j < result.length; j++) {
      if (arr[i] === result[j]) {
        isDuplicate = true;
        break;
      }
    }
    if (isDuplicate === false) {
      result.push(arr[i]);
    }
  }

  return result;
}

console.log(removeDuplicate([1, 2, 2, 3, 4, 4, 5]));

// question 3

// To check the string or number is palindrome or not( ex: 121,madam,anna) using reverse method
// Examples:
// - 121 → 121 → Palindrome
// - madam → madam → Palindrome
// - anna → anna → Palindrome
// - 123 → 321 → Not Palindrome

function palindrome(input) {
  let reverse = "";
  input = String(input).toUpperCase();
  // input = input.toUpperCase();

  for (let i = input.length - 1; i >= 0; i--) {
    reverse = reverse + input[i];
  }
  if (input === reverse) {
    return "its palindrome";
  } else return "its not palinrome";
}

console.log(palindrome("mAdam")); // true
console.log(palindrome("anna")); // true
console.log(palindrome("hello")); // false
console.log(palindrome(121)); // false

// question4
// String reverse without reversing of individual words (Array of elements can be reverse with reverse() method but for string it is won't possible so required to split and then join.
// "Hello World JavaScript"
// "JavaScript World Hello"

function reverse(str) {
  // let result = str.split(" ").reverse().join(" ");
  let result = "";
  let word = "";

  for (let i = str.length - 1; i >= 0; i--) {
    if (str[i] !== " ") {
      word = str[i] + word;
    } else {
      if (word !== "") {
        result = result + word + " ";
        word = "";
      }
    }
  }
  if (word !== "") {
    result = result + word;
  }

  return result;
}

console.log(reverse("Hello World JavaScript"));

// question 5
// String reverse with reversing of individual words
// "Hello World JavaScript"
// "tpircSavaJ dlroW olleH"

function reverseStr(input) {
  let result = "";

  for (let i = input.length - 1; i >= 0; i--) {
    result = result + input[i];
  }
  return result;
}

console.log(reverseStr("Hello World JavaScript"));

// question 6
// Check if a string is an Anagram
// String 1	String 2	Result
// listen	silent	Anagram
// heart	earth	Anagram
// hello	world	Not Anagram
// cat	act	Anagram

function isAnagram(input1, input2) {
  if (input1.length !== input2.length) {
    return false;
  }

  for (let i = 0; i < input1.length; i++) {
    let found = false;

    for (let j = 0; j < input2.length; j++) {
      if (input1[i] === input2[j]) {
        found = "true";
        break;
      }
    }
    if (found === false) {
      return false;
    }
  }
  return true;
}
console.log(isAnagram("listen", "silent"));
console.log(isAnagram("hello", "world"));
