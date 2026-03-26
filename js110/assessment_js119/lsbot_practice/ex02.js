/*
Create a function that takes a string as an argument and 
returns the first character that does not appear more than once in the string. 

If all characters repeat, or if the string is empty, the function should return null. 

The comparison should be case-sensitive.

PROBLEM:
- input: string as an argument 
- output: the first character that does not appear more than once in the string;
 * If all characters repeat, 
 * if the string is empty, the function should return null. 

Expliciut rules: The comparison should be case-sensitive.

EXAMPLES:

DATA STRUCTURES
- {char: [count, firstIndex]}
- [seen chars]

ALGORITHM
- Loop through chars
- Update tally

- Filter tally for chars with count1
- Sort tally by firstIndex ascending
- Return first element from sorted tally
*/

function firstNonRepeatingCharacter(inputString) {
  if (inputString.length === 0) return null;

  let tally = {};

  inputString.split('').forEach((char, index) => {
    let currChar = char.toLowerCase();
    
    if (Object.keys(tally).includes(currChar)) {
      tally[currChar][0] += 1;
    } else {
      tally[currChar] = [1, index];
    }
  });

  let sortedTally = Object.entries(tally)
    .filter(element => element[1][0] === 1)
    .sort((a, b) => a[1][1] - b[1][1]);

  if (sortedTally.length === 0) return null;
  console.log(sortedTally);

  return inputString[sortedTally[0][1][1]];
}

// string is empty - return null
// all chars repeat - return null

const p = console.log;

p(firstNonRepeatingCharacter('stress') === 't');
p(firstNonRepeatingCharacter('sTreSS') === 'T');
p(firstNonRepeatingCharacter('abacabad') === 'c');
p(firstNonRepeatingCharacter('aabbcc') === null);
p(firstNonRepeatingCharacter('zzyyxxww') === null);
p(firstNonRepeatingCharacter('') === null);
p(firstNonRepeatingCharacter('aaabcccdeeef') === 'b');
p(firstNonRepeatingCharacter('hello world') === 'h');