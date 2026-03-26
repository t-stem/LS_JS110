
/*
PROBLEM
- Inputs
  * array of strings

- Output
  * Sum of numberic values for each string

Explicit rules
- Numeric value = number composed of first digit and last digit in string

Implicit rules
- 

EXAMPLES
console.log(sumStringValues(['1abc2', 'pqr3stu8vwx', 'a1b2c3d4e5f', 'treb7uchet']); // 142


DATA STRUCTURES
- Array of strings
- Array of numbers

ALGORITHM
- Find numeric values of a string (separate function)
  * Initialize digitsString as string of all digits 0-9
  * Initialize numsString as empty string
  * Loop through the chars of the string
    * Check if currentChar is in digitsString
      If yes, append currentChar to digitsString
  * Take the first and the last char of digits and combine them in resultString
  * If the length of resultsString = 1, duplicate the char in resultsString
  * Convert resultString into a number numVal
  * Return numVal
- Iterate through stringsArray
  * Find numeric values of each string
  * Put them into a new array numsArray
- Initliaze sum = 0
- Itererate through numsArray
  * Add all values in numsArray to the variable sum

*/

function findNumValue(inputString) {
  const digitsString = '0123456789';
  let numsString = '';

  for (let currentChar of inputString) {
    if (digitsString.includes(currentChar)) {
      numsString += currentChar;
    }
  }
  
  let resultString = numsString[0] + numsString[numsString.length - 1];

  return Number(resultString);
  // let resultString = numsString[0] + numsString[numsString.length - 1];
}

/*
console.log(findNumValue('1abc2')); // 12
console.log(findNumValue('pqr3stu8vwx')); // 38
console.log(findNumValue('a1b2c3d4e5f')); // 15
console.log(findNumValue('treb7uchet')); // 77
*/

let testArray = ['1abc2', 'pqr3stu8vwx', 'a1b2c3d4e5f', 'treb7uchet'];

function sumStringValues(stringsArray) {
  let numValArray = stringsArray.map(string => findNumValue(string));

  return numValArray.reduce((sum, numVal) => sum + numVal, 0);
}

console.log(sumStringValues(testArray))