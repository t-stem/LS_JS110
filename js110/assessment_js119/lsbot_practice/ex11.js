/*
Create a function that takes an array of numbers nums and moves all 0's to the end of it while maintaining the relative order of the non-zero elements. 
The function should modify the array in-place and return the modified array.

PROBLEM:
- Inputs: an array of numbers
- Ouput: modified array
  * moves all 0's to the end of it while maintaining the relative order of the non-zero elements.
  * return modified array

- Explicit rules:
  - values may not be numbers

DATA STRUCTURES:
- ARR

ALGORITHM:
- Loop through array
- IF currElement is a number AND currElement equals 0
  find index of last non-zero element
  remove this element from the array
  insert a zero in its place
  remove zero from the array
  insert non-zero element instead of zero
*/

function findFirstNonzero(array1) {
  for (let j = 0; j < array1.length; j += 1) {
    if (!Number.isNaN(array1[j]) && array1[j] !== 0) return j;
  }
}

function moveZeroes(arr) {
  let length = arr.length; 

  for (let i = 0; i < length; i += 1) {
    if (arr[i] === 0) {
      arr.splice(i, 1, null)
      arr.push(0);
    }
  }

  for (let j = 0; j < arr.length; j += 1) {
    if (arr[j] === null) {
      arr.splice(j, 1);
    }
  }
  
  return arr;
}

const p = console.log;
const eq = (arr1, arr2) => JSON.stringify(arr1) === JSON.stringify(arr2);

p(eq(moveZeroes([0, 1, 0, 3, 12]), [1, 3, 12, 0, 0]));
p(eq(moveZeroes([0]), [0]));
p(eq(moveZeroes([1, 2, 3, 4]), [1, 2, 3, 4]));
p(eq(moveZeroes([0, 0, 1]), [1, 0, 0]));
p(eq(moveZeroes([]), []));
p(eq(moveZeroes([false, 1, 0, 1, 2, 0, 1, 3, "a"]), [false, 1, 1, 2, 1, 3, "a", 0, 0])); // Note: handles non-numeric types


