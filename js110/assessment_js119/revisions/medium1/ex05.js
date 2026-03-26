/* 
Write a function that takes a sentence string as an argument and returns that string with every occurrence of a "number word" — 'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine' — converted to its corresponding digit character.


PROBLEM:
- Input: sentence string
- Output: "number word" — 'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine' — converted to its corresponding digit character.

EXAMPLES:
-

DATA STRUCTURES:
- {numWord: numChar}
- [words]

ALGORITM
SET dict = {numWord: numChar}

Split sentence into array of words (with punctuation included)
Loop through array
  IF keys of dict inlude the word (lowercase)
    replace word with its numChar

Join array into newString

RETURN newString
*/

function wordToDigit(sentence) {
  let dict = {one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', zero: '0'};
  let words = sentence.split(' ');

  let newWords = words.map(word => {
    let wordLower = word.toLowerCase();
    
    for (let key in dict) {
      if (wordLower.includes(key)) {
        return wordLower.replace(key, dict[key]);
      }
    }

    return word;
  });

  return newWords.join(' ');
}

console.log(wordToDigit('Please call me at five five five one two three four. Thanks.'));
// "Please call me at 5 5 5 1 2 3 4. Thanks."