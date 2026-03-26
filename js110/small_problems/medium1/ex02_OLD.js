/*
Write a function that rotates the last count digits of a number. 

To perform the rotation, move the first of the digits that you want to rotate to the end 
and shift the remaining digits to the left.
*/

const BASE = 10;

function extractRightmostDigits(inputNumber, count) {
  let extractedDigits = 0;
  let currentNumber = inputNumber;

  for (i = 0; i < count; i +=1) {
    let currentDigit = currentNumber % BASE;
    extractedDigits = extractedDigits + currentDigit * BASE ** i;
    currentNumber = (currentNumber - currentDigit) / BASE; 
  }

  return extractedDigits;
}

function reverseDigits(inputNumber) {
  let currentNumber = inputNumber;
  let reversedNumber = 0;

  while (currentNumber % BASE !== 0) {
    currentDigit = currentNumber % BASE;
    reversedNumber = reversedNumber * BASE + currentDigit;
    currentNumber = (currentNumber - currentDigit) / BASE;
  }

  return reversedNumber;
}

function rotateDigits(inputNumber) {
  let finalDigit = extractRightmostDigits(inputNumber, 1);
  let reversedNumber = reverseDigits(inputNumber);
  let reversedFinalDigit = extractRightmostDigits(reversedNumber, 1);
  let newNumber = reversedFinalDigit;
  let currentNumber = inputNumber;

  while
  
}

function rotateRightmostDigits (inputNumber, count) {
  let countDigits = extractRightmostDigits(inputNumber, count);
  console.log(`Count digits = ${countDigits}`)
  let reversedDigits = reverseDigits(countDigits);
  console.log(`Reversed digits = ${reversedDigits}`)
  return inputNumber - countDigits + reversedDigits;
}

// test cases
console.log(rotateRightmostDigits(735291, 1));      // 73529 1
console.log(rotateRightmostDigits(735291, 2));      // 7352 19
console.log(rotateRightmostDigits(735291, 3));      // 735 912
console.log(rotateRightmostDigits(735291, 4));      // 73 2915
console.log(rotateRightmostDigits(735291, 5));      // 7 52913
console.log(rotateRightmostDigits(735291, 6));      // 352917