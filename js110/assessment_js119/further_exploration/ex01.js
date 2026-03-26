/*
Write a function that takes a string and returns an object containing the following three properties:

the percentage of characters in the string that are lowercase letters
the percentage of characters that are uppercase letters
the percentage of characters that are neither
You may assume that the string will always contain at least one character.

PROBLEM:
Input: string
Output: object
  * the percentage of characters in the string that are lowercase letters
  * the percentage of characters that are uppercase letters
  * the percentage of characters that are neither

Explicit rules:
- You may assume that the string will always contain at least one character.

EXAMPLES:

DATA STRUCTURES:
- {charType: percentage (string with two decimals)}
- [lower case letters]
- [upper case letters]

- [neither chars]

ALGORITHM
- Split string into array

- Filter array for
  * upper case letters
  * lower case letters
- Calculate
  * total chars in string
  * upper case chars
  * lower case chars
  * neither
- Calculate percentages
  * Add percentages to object

Loop through array
  IF currChar = upperCase
    increase lowerCount
  IF currChar = lower
    increase upperCount
  ELSE
    increase neitherCount

- Calculate percentages
- Return object with percentages
*/

function isUpper(char) {
  return char >= 'A' && char <= 'Z';
}

function isLower(char) {
  return char >= 'a' && char <= 'z';
}

function toPercentage(num, denom) {
  return (num / denom * 100).toFixed(2);
}

function letterPercentages(str) {
  let strArr = str.split('');
  let upperCount = strArr.filter(char => isUpper(char)).length;
  let lowerCount = strArr.filter(char => isLower(char)).length;
  let totalCount = strArr.length;
  let neitherCount = totalCount - upperCount - lowerCount;

  return {
    lowercase: toPercentage(lowerCount, totalCount),
    uppercase: toPercentage(upperCount, totalCount),
    neither: toPercentage(neitherCount, totalCount)
  }
}


console.log(letterPercentages('abCdef 123'));
// { lowercase: "50.00", uppercase: "10.00", neither: "40.00" }

console.log(letterPercentages('AbCd +Ef'));
// { lowercase: "37.50", uppercase: "37.50", neither: "25.00" }

console.log(letterPercentages('123'));
// { lowercase: "0.00", uppercase: "0.00", neither: "100.00" }
