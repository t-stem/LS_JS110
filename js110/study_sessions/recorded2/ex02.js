/*

create function that increments a string
if the string ends in a number, the number should be incremented by 1
if the the string doesn't end in a number, 1 should be appended


PROBLEM
- Inputs: string
- Output: incremented string

- Explicit rules
  * if the string ends in a number, the number should be incremented by 1
  * if the the string doesn't end in a number, 1 should be appended

- Implicit rules
  * If string ends in 9, string length will increase by 1

EXAMPLES */
console.log(incrementString('foobar0')); // foobar1
console.log(incrementString('foobar999')); // foobar1000
console.log(incrementString('foo')); // foo1
console.log(incrementString('foobar1')); // foobar2
console.log(incrementString('1')); // 2
console.log(incrementString('9')); // 10
console.log(incrementString('fo99obar99')); // fo99obar100
console.log(incrementString(''));
console.log(incrementString(''));

/*
DATA STRUCTURES
- strings
- maybe array to hold chars/digits

ALGORITHM
- Identify if inputString ends in numeric char (helper function)
  * SET digits = string of digits 0-9
  * SET digitsArray = empty array
  * Loop through chars of inputString starting from the last one looping 'forward'
    IF currentChar is included in digits
      Prepend digit to endingDigits
    ELSE
      Break from the loop
  * SET endingDigits = digits in digitsArray joined together
      IF length of digitsArray equals zero, endingDigits will be an empty string
  * SET croppedString = inputString with ending digits removed
  * SET endingNum = endingDigits converted to number
  * SET replacementString = String of endingDigits + 1
  * SET incrementedString = croppedString concatenated with replacementString
  * RETURN incrementedString

CODE */
function incrementString(inputString) {
  const DIGITS = '012356789';
  let digitsArray = [];

  for (let i = inputString.length - 1; i >= 0; i -= 1) {
    let currentChar = inputString[i];

    if (DIGITS.includes(currentChar)) {
      digitsArray.unshift(currentChar);

    } else {
      break;

    }
  }

  let endingDigits = digitsArray.join('');
  let croppedString = inputString.slice(0, inputString.length - digitsArray.length);

  let endingNum = Number(endingDigits);
  let replacementString = String(endingNum + 1);
  
  return croppedString + replacementString;
}