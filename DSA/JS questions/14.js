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

  for (let i = input.length - 1; i >= 0; i--) {
    reverse = reverse + input[i];
  }
  if (input === reverse) {
    return "its palindrome";
  } else return "its not palinrome";
}

console.log(palindrome("madam")); // true
console.log(palindrome("anna")); // true
console.log(palindrome("hello")); // false
