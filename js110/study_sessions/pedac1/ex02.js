/*
Given int n, find the max number you can obtain by deleting one digit of n.

PROBLEM:
- Input: int n
- Output: max number by deleting one digit

EXAMPLES:
- 

DATA STUCUTRES
- [digits]
- [nums with deleted digits, sorted desc]

ALGORITHM:
1)
- Convert number to string
- Convert string to array
- Find combinations of digits, leaving out one
  * Loop over a copy of array
  * Splice one digit
  * Convert combination into string
  * Convert string into numbers
  * Push numbers to adjNums array

- Sort adjNums desc
- Return first number from adjNums

2) 
- Loop over digits
  - Create string with remaining digits (exclude current digit)
  - Covert string to num
  - IF num is bigger than num from previous iteration
    SET num = new num
  - Return num

*/

function deleteDigit(int) {
  let numString = String(int);
  let numArr = numString.split('');
  let adjNums = [];

  for (let i = 0; i < numArr.length; i += 1) {
    let copyArr = numArr.slice();
    copyArr.splice(i, 1);
    let modNum = Number(copyArr.join(''));
    adjNums.push(modNum);
  }

  adjNums.sort((a, b) => b - a);

  return adjNums[0];
}

console.log(deleteDigit(791983)); // 91983
console.log(deleteDigit(152)); // 52
console.log(deleteDigit(1001)); // 101
console.log(deleteDigit(10)); // 1

