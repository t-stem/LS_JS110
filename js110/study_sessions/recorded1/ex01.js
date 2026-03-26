// calculate numbers inside a string
// assume that string will only include non-negative numbers

/* PEDAC
P
- Input: string
- Output: number (sum of all numbers in string)
- Explicit requirements
  * No negative numbers

- how are consecutive numerical chars treated? as one number or is each char treated individually?
  * they are treated as a single number

D
- arrays (split string)

A
- SET numsArray = empty array
- SET numChars = string of all numbers 0-9

findNumbers()
- SET numStringsArray = empty array
- SET i = 0;
- SET length = length of string
- SET numString = empty string
- WHILE i < length
  IF char at position i is include in numChars
    SET numString = numString + char at position i
  IF char at position i is not included in numChars
    IF numString is not an empty string
      ADD numString to numStringsArray
      SET numString = empty string
  - RETURN numStringsArray

  - SET numsArray = numStringsArray with all elements converted to numbers
  - RETURN sum of elements in numsArray

*/

function findNumbers(inputString) {
  const numChars = '0123456789';
  let numStringsArray = [];
  let numString = '';

  for (let char of inputString) {
    if (numChars.includes(char)) {
      numString += char;
    } else if (numString !== '') {
      numStringsArray.push(numString);
      numString = '';
    }
  }

  numStringsArray.push(numString);

  return numStringsArray;
} 

function sumOfNumbers(inputString) {
  let numStringsArray = findNumbers(inputString);
  let numsArray = numStringsArray.map(numString => Number(numString));
  let sum = numsArray.reduce((sum, num) => sum + num, 0);
  return sum;
}

console.log(sumOfNumbers('L12aun3ch Sc3hoo45l')); // 63
console.log(sumOfNumbers('HE2LL3O W1ORL5D')); // 11


