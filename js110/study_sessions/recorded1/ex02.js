// find index N in array of integers where sum of ints to the left is equal to the sum of the ints on the right
// if there is no such index N, return -1

/* PEDAC
Problem
- Inputs: array of ints
- Output: index N where sum of ints left of N = sum of ints right of N

- rules
 * return -1 if there is no such index

quesitons:
- what about either end of the array? -> sum is considered zero

Examples:
- 

D
- array

A
- SET sumArray = sum of whole array
- SET sumLeft = 0
- SET sumRight = sumArray

- SET N = 0;
- WHILE i < length of array
  IF sumLeft === sumRight
    RETURN N
  ELSE
    SET sumLeft = sumLeft + array[N]
    SET sumRight = sumLeft - array[N]
- RETURN -1

*/

// PEDAC was wrong - order of adjusting the sums and evaluating the return condition should be reversed

function findEvenIndex (numsArray) {
  let sumOfArray = numsArray.reduce((sum, num) => sum + num, 0);
  let sumLeft = 0;
  let sumRight = sumOfArray;

  for (let N = 0; N < numsArray.length; N += 1) {
    if (N > 0) {
      sumLeft += numsArray[N - 1];
    }
    sumRight -= numsArray[N];
    
    if (sumLeft === sumRight) {
      return N;
    }
  }

  return -1;
}

console.log(findEvenIndex([1, 2, 3, 4, 3, 2, 1])); // 3
console.log(findEvenIndex([1, 100, 50, -51, 1, 1])); // 1
console.log(findEvenIndex([1, 2, 3, 4, 5, 6])); // -1
console.log(findEvenIndex([20, 10, 30, 10, 10, 15, 35])); // 3
console.log(findEvenIndex([20, 10, -80, 10, 10, 15, 35])); // 0
console.log(findEvenIndex([10, -80, 10, 10, 15, 35, 20])); // 6
console.log(findEvenIndex([-1, -2, -3, -4, -3, -2, -1])); // 3

