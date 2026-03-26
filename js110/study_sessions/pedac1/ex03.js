/*

Write a function to detect whether a sentence is a pangram (contains each letter in the alphabet at least once).

Ignore numbers and punctuation.

PROBLEM:
- Input: string
- Output: boolean (true if pangram, false if not)

- Explicit rules:
  * Ignore numbers and punctuation.

EXAMPLES:

DATA STRUCTURES
- {tally of alphabet}
- [letters of alphabet]
- 'letters of alphabet'

ALGORITHM
- SET alphabet = [letters of alphabet]
- FOR each char in the string
  * IF char occurs in alphabet
      pop the char from alphabet
  * IF length of alphabet = 0
      RETURN true
- RETURN false
*/

function pangram(str) {
  let alphabet ='abcdefghijklmnopqrstuvwxyz'.split('');

  for (let char of str) {
    char = char.toLowerCase();

    if (alphabet.includes(char)) {
      let index = alphabet.indexOf(char);

      alphabet.splice(index, 1);
    }

    if (alphabet.length === 0) return true;
  }

  return false;
}

console.log(pangram('The quick brown fox jumps over the lazy dog.')) // true
console.log(pangram('This is not a pangram.')) // false