/* 
Create a function that takes a string containing just the characters (, ), {, }, [ and ] as an argument. 

The function should determine if the input string is valid.

An input string is valid if:

Open brackets are closed by the same type of brackets.
Open brackets are closed in the correct order.
Every close bracket has a corresponding open bracket of the same type.
An empty string is also considered valid.

PROBLEM
- Inputs: a string containing just the characters (, ), {, }, [ and ]
- Outpus:  boolean - determine if the input string is valid.

DATA STRUCTURES
- three variables
  * roundBalance
  * squareBalance
  * curlyBalance

ALGORITHM
- IF string = ''
  RETURN true

- SET all balances to 0

- LOOP through chars
    IF char is opening
      Increase corresponding balance by 1
    IF char is closing
      Decrease corresponding balance by 1

- IF all balances are 0
  RETURN true
- ELSE
  RETURN false

*/

function isValid(str) {
  let roundBalance = 0;
  let squareBalance = 0;
  let curlyBalance = 0;
  let lastOpen = [];
  let lastClose = [];
  

  for (let char of str) {
    switch (char) {
      case '(':
        roundBalance += 1;
        lastOpen.push('round');
        break;
      case ')':
        roundBalance -= 1;
        lastClose.push('round');
        break;
      case '[':
        squareBalance += 1;
        lastOpen.push('square');
        break;
      case ']':
        squareBalance -= 1;
        lastClose.push('square');
        break;
      case '{':
        curlyBalance += 1;
        lastOpen.push('curly');
        break;
      case '}':
        curlyBalance -= 1;
        lastClose.push('curly');
        break;
    }

    if (lastClose.length >= 1 && lastOpen.pop() !== lastClose.pop()) return false;
  }


  if (roundBalance !== 0 || squareBalance !== 0 || curlyBalance !== 0) return false

  return true;
}

const p = console.log;

p(isValid("()") === true);
p(isValid("()[]{}") === true);
p(isValid("(]") === false);
p(isValid("([)]") === false);
p(isValid("{[]}") === true);
p(isValid("") === true);
p(isValid("[") === false);
p(isValid("]") === false);