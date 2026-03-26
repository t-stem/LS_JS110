/*
Create a function that takes an array of integers as an argument and 
returns a new array where each element is the product of all the numbers in the original array except the one at that index.

You may not use division in your solution.

PROBLEM:
- Inputs: array of ints
- Outputs: new array where each element is the product of all the numbers in the original array except the one at that index

Explicit rules:
- You may not use division in your solution.

EXAMPLES

DATA STRUTURES:
- [spliced array with element n removed]

ALGORITHM
- LOOP through the array
    SET prodElements = Spliced array -> remove element n
    Push prodElements to new array

    */

function productExceptSelf(inputArray) {
  return inputArray
    .map((element, index) => {
      let copiedArray = inputArray.slice();
      copiedArray.splice(index, 1);
      return copiedArray.reduce((prod, num) => prod * num, 1);
    })
}




const p = console.log;
const eq = (arr1, arr2) => JSON.stringify(arr1) === JSON.stringify(arr2);


p(eq(productExceptSelf([1, 2, 3, 4]), [24, 12, 8, 6]));
p(eq(productExceptSelf([2, 3, 4, 5]), [60, 40, 30, 24]));
p(eq(productExceptSelf([1, 1, 1]), [1, 1, 1]));
p(eq(productExceptSelf([5, 2]), [2, 5]));
p(eq(productExceptSelf([0, 1, 2]), [2, 0, 0]));

