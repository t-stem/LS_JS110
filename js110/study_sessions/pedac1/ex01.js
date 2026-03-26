/*
PROBLEM:
- Input: 2 nums (num and s)
- Output Array of s palindromes that come after num

Explicit rules:
- paldindrome has at least two digits

EXAMPLES:


DATA STRUCTURES:
- [palindromes]
- 

ALGORITHM:
- SET palindromes = empty array
- WHILE length of palindrome < s
  SET num = num + 1
  IF num is a palindrome
    Append num to palindromes

  RETURN palindromes

- isPalindrome
  * Convert number to string
  * Loop through digits until boundary digit
    SET boundary = length / 2 for odd lengths
    SET boundary = ceil of length / 2 for even lengths

    IF firstDigit !== lastDigit
      RETURN false
    
    RETURN true

*/

function isPalindrome(int) {
  let numberString = String(int);
  let length = numberString.length;
  let boundary = numberString.length % 2 === 0 ? length / 2 + 1 : Math.floor(length / 2);

  if (length <= 1) return false;

  for (let i = 0; i < boundary; i += 1) {
    if (numberString[i] !== numberString[length - 1 - i]) return false
  }

  return true;
}

function palindrome(num, s) {
  let palindromes = [];

  if (isPalindrome(num)) {
    palindromes.push(num);
  }

  while (palindromes.length < s) {
    num += 1;

    if (isPalindrome(num)) {
      palindromes.push(num);
    }
  }

  return palindromes;
}


console.log(palindrome(6, 4)); // [11, 22, 33, 44]
console.log(palindrome(75, 1)); // [77]
console.log(palindrome(101, 2)); // [101, 111]
console.log(palindrome(20, 0)); // []
console.log(palindrome(0, 4)); // [11, 22, 33, 44]
