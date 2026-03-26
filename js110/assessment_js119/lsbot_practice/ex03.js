/*

Create a function that takes a string as an argument and returns its longest palindromic substring. 

A palindrome is a string that reads the same forwards and backward.

If there are multiple palindromic substrings with the same maximum length, 
return the one that appears earliest in the original string. If the input string is empty, return an empty string.

PROBLEM:
- Inputs: string
- Outputs: 
  * If the input string is empty, return an empty string
  * longest palindromic substring
  * If there are multiple palindromic substrings with the same maximum length, 
  return the one that appears earliest in the original string.

Explicit rules:
- A palindrome is a string that reads the same forwards and backward.

DATA STRUCTURES:
{ substring: [isPalindrome(substring), index] }
 [[substring, isPalindrome, indexInString]]

ALGORITHM:
- Find substrings

- isPalindrome
  - check if string is equal to its reverse

- filter substrings by palindromes
- sort filteredSubstrings by indexInString
*/

function findSubstrings(str) {
  let substringsArray = [];

  for (let i = 0; i < str.length; i += 1) {
    let builtString = '';

    for (let j = i; j < str.length; j += 1) {
      builtString += str[j];
      if (!substringsArray.includes(builtString)){
        substringsArray.push(builtString);
      }
    }
  }
  return substringsArray;
}

function isPalindrome(thisString) {
  return thisString === thisString.split('').reverse().join('');
}

function longestPalindromicSubstring(inputString) {
  if (inputString.length === 0) return '';

  let substrings = findSubstrings(inputString);

  let mappedSubstrings = substrings.map(substring => [substring, isPalindrome(substring), inputString.indexOf(substring)]);

  let superSubstrings = mappedSubstrings.filter(substring => substring[1] === true);

  superSubstrings.sort((a, b) => b[0].length - a[0].length);

  let maxLength = superSubstrings[0][0].length;

  let hyperSubstrings = superSubstrings.filter(substring => substring[0].length === maxLength);

  hyperSubstrings.sort((a, b) => a[2] - b[2]);

  return hyperSubstrings[0][0]; 
}
// RETURN EMPTY STRING IF L = 0


const p = console.log;

p(longestPalindromicSubstring('babad') === 'bab');
p(longestPalindromicSubstring('cbbd') === 'bb');
p(longestPalindromicSubstring('a') === 'a');
p(longestPalindromicSubstring('ac') === 'a');
p(longestPalindromicSubstring('') === '');
p(longestPalindromicSubstring('racecar') === 'racecar');
p(longestPalindromicSubstring('forgeeksskeegfor') === 'geeksskeeg');
p(longestPalindromicSubstring('noon') === 'noon');