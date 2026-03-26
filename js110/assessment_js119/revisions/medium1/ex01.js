/*
Write a function that rotates an array by moving the first element to the end of the array. 

Do not modify the original array.

If the input is not an array, return undefined.
If the input is an empty array, return an empty array.
Review the test cases below, then implement the solution accordingly.


PROBLEM:
- Inputs:  an array 
- Outputs: rotated array, moving the first element to the end of the array

- Explicit rules:
  * Do not modify the original array.
  * If the input is not an array, return undefined.
  * If the input is an empty array, return an empty array.

DATA STRUCTURES
- copied array
- 


ALGORITHM:
IF input is not an array
  RETURN undefined
IF inputArray is empty
  RETURN empty array

1) Mutates copiedArray
Remove first element of copiedArray
Push removed element onto copiedArray
Shift entire array 1 index position to the left
Return copiedArray

2)
SET outputArray = empty array
Loop through inputArray, starting at index 1
  - Push each element to outputArray
SET lastElement = first element of inputArray
Push lastElement onto outputArray
Return outputArray

*/

function rotateArray2(inputArr) {
  if (!Array.isArray(inputArr)) return undefined;

  if (inputArr.length === 0) return [];
  
  let copiedArr = inputArr.slice();

  let lastElement = copiedArr.shift();
  copiedArr.push(lastElement);

  return copiedArr;
}

function rotateArray(inputArr) {
  if (!Array.isArray(inputArr)) return undefined;

  if (inputArr.length === 0) return [];
  
  let outputArr = [];

  for (let i = 1; i < inputArr.length; i += 1) {
    outputArr.push(inputArr[i]);
  }

  outputArr.push(inputArr[0]);

  return outputArr;
}

console.log(rotateArray([7, 3, 5, 2, 9, 1]));       // [3, 5, 2, 9, 1, 7]
console.log(rotateArray(['a', 'b', 'c']));          // ["b", "c", "a"]
console.log(rotateArray(['a']));                    // ["a"]
console.log(rotateArray([1, 'a', 3, 'c']));         // ["a", 3, "c", 1]
console.log(rotateArray([{ a: 2 }, [1, 2], 3]));    // [[1, 2], 3, { a: 2 }]
console.log(rotateArray([]));                       // []

// return `undefined` if the argument is not an array
console.log(rotateArray());                         // undefined
console.log(rotateArray(1));                        // undefined


// the input array is not mutated
let array = [1, 2, 3, 4];
console.log(rotateArray(array));                    // [2, 3, 4, 1]
console.log(array);                                 // [1, 2, 3, 4]