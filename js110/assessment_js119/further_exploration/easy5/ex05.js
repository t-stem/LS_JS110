/*
Write a function that combines two arrays passed as arguments, and returns a new array that contains all elements from both array arguments, with each element taken in alternation.

You may assume that both input arrays are non-empty, and that they have the same number of elements.

PROBLEM:
- Input: two arrays
- Output: new array that contains all elements from both array arguments, with each element taken in alternation.

Explicit rules
- You may assume that both input arrays are non-empty, and that they have the same number of elements.

EXAMPLES:

ALGORITHM:
SET output = []
WHILE i < length of array1
  appending array1[i]
  append array2[i]

RETURN output

*/

function interleave1(array1, array2) {
  let output = [];
  
  for (let i = 0; i < array1.length; i += 1) {
    output.push(array1[i]);
    output.push(array2[i]);
  }
  
  return output;
}

function interleave2(array1, array2) {
  let output = [];

  array1.forEach((element, index) => {
    output.push(element);
    output.push(array2[index]);
  })

  return output;
}

function interleave3(array1, array2) {
  let output = [];

  array1.reduce((newArr, element, index) => {
    newArr.push(element);
    newArr.push(array2[index]);
    return newArr;
  }, output);

  return output;
}

console.log(interleave3([1, 2, 3], ['a', 'b', 'c']));    // [1, "a", 2, "b", 3, "c"]