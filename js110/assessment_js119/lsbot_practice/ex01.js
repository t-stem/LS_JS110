/*
Create a function that takes an array of strings and groups anagrams together. 
Anagrams are words that have the same characters in the same quantity. 

The function should return an array of arrays, where each inner array is a group of anagrams.

The order of the anagram groups and the words within each group does not matter. You may assume that all inputs are lowercase strings.

Problem:
- Input: array of strings
- Output: arrays, where each inner array is a group of anagrams

Explicit ruleS:
- Anagrams are words that have the same characters in the same quantity. 
- order of the anagram groups and the words within each group does not matter
- You may assume that all inputs are lowercase strings.

EXAMPLES

DATA STRUCTURES:
- [[anagrams1], [anagrams2]]
- {letter: count}

ALGORITHMS:
- isAnagram(string1, string2)
  - loop through the strings
  - keep tally of letters
  - see if tallies match
    * IF keys don't match
      return false
    * loop through keys and check if the corresponding values match

Alt:
- isAnagram(string1, string2)
  - Loop through string
  - IF lengths of two strings aren't equal
    RETURN false
  - find occurance of currentChar1 in string2
    IF no occurance
      RETURN false
    Remove the respective chars from both strings
  
- filter array by anagrams
- add filtered array to outputArray

Alt:
- sort array by anagrams


*/

function isAnagram(string1, string2) {
  if (string1.length !== string2.length) return false;

  for (let char1 of string1) {
    let string2index = string2.indexOf(char1);
    console.log(string2index)

    if (string2index === -1) return false;

    string2 = string2.split('').splice(string2index, 1).join('');
    console.log(string2);
  }

  return true;
}

function groupAnagrams(stringsArray) {
  let completed = []

  while (stringsArray.length > 0){
    let anagrams = [];

    for (let i = 1; i < stringsArray.length; i += 1) {
      anagrams.push(stringsArray[0]);

      if (isAnagram(stringsArray[0], stringsArray[i])) {
        anagrams.push(stringsArray[i])
        
      }
    }
      
    });
  }
  
}

const p = console.log;

// Custom equality function for comparing arrays of arrays where order doesn't matter
const eq = (arr1, arr2) => {
  if (arr1.length !== arr2.length) return false;

  const normalize = (arr) => {
    return arr.map(inner => inner.slice().sort().join(','))
              .sort()
              .join('|');
  };

  return normalize(arr1) === normalize(arr2);
};

let words = ["eat", "tea", "tan", "ate", "nat", "bat"];
let expected = [["bat"], ["nat", "tan"], ["ate", "eat", "tea"]];
p(eq(groupAnagrams(words), expected));

words = [""];
expected = [[""]];
p(eq(groupAnagrams(words), expected));

words = ["a"];
expected = [["a"]];
p(eq(groupAnagrams(words), expected));

words = ["cab", "tin", "pew", "duh", "may", "ill", "buy", "bar", "max", "doc"];
expected = [["max"], ["buy"], ["doc"], ["may"], ["ill"], ["bar"], ["cab"], ["pew"], ["duh"], ["tin"]];
p(eq(groupAnagrams(words), expected));

words = [];
expected = [];
p(eq(groupAnagrams(words), expected));
