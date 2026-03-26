/*

Create a function that takes a string and an integer numRows. 
The function should write the string's characters in a zigzag pattern over the given number of rows and then return the characters read line by line.

For example, the string "PAYPALISHIRING" with numRows = 3 would be written as:
P   A   H   N
A P L S I I G
Y   I   R

PROBLEM:
- Input: string and an integer numRows
- Output: 
  * write the string's characters in a zigzag pattern over the given number of rows and then .
  * return the characters read line by line


EXAMPLES:

DATA STRUCTURES:
[[row0], [row1]... [rown-1]]

ALGORITHM:
WHILE there are chars left
printDown for ROWS
printUp for ROWS-2


printDown 
- print chars in subsequent rows, starting from 0 until reaching the bottom

- print chars in subsequent rows, starting from the bottom+1 until reaching 0


*/

function selectChars(inputString, start, increment) {
  let chars = [];

  for (let i = start; i < inputString.length; i += increment) {
    chars.push(inputString[i]);
  }

  return chars;
}

function zigzagConvert2 (string, rows) {
  let rowsArray = [];

  for (let i = 0; i < rows; i += 1) {
    let oddEven = i % 2 === 0 ? 1 : -1;
    let row = selectChars(string, i, rows + oddEven)
    rowsArray.push(row);
  }

  stringsArray = rowsArray.map(row => row.join(''));

  console.log(stringsArray.join(''));
}



function zigzagConvert(string, rows) {
  let index = 0;
  let rowsArray = [];

  for (let r = 0; r < rows; r += 1) {
    rowsArray.push([]);
  }

  while (index < string.length) {
    for (let i = 0; i < rows; i += 1) {
      rowsArray[i].push(string[index])
      index += 1;
    }

    for (let j = rows - 2; j > 0; j -= 1) {
      rowsArray[j].push(string[index]);
      index += 1;
    }
  }

  return rowsArray.flat().join('');
}





const p = console.log;

p(zigzagConvert("PAYPALISHIRING", 3) === "PAHNAPLSIIGYIR"); // 0, 4, 8, 12 // 1, 3, 5, 7, 
p(zigzagConvert("PAYPALISHIRING", 4) === "PINALSIGYAHRPI"); // 0, 6, 12, // 2, 5, 
p(zigzagConvert("A", 1) === "A");
p(zigzagConvert("AB", 1) === "AB");
p(zigzagConvert("HELLO", 2) === "HLOEL");