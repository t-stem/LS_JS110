## CHOICE OF LOOPS
- choose for loops if there's a need to break, continue or return early
- otherwise, choose .forEach(), .map() etc.

## SELECTING CHARS IN A STRING
1) Use regex

2) Use array with desired chars, and check if currChar is included 

3) Use helper functions with following syntax (MAKE SURE TO USE STRINGS IN RETURN STATEMENT)

function isLowerCase(char) {
  return char >= 'a' && char <= 'z'; 
}

function isUpperCase(char) {
  return char >= 'A' && char <= 'Z';
}

function isLetter(char) {
  char = char.toLowerCase();
  return char >= 'a' && char <= 'z';
}

function isNumber(char) {
  return char >= '0' && char <= '9';
}

## SWAPPING
- Create a 'memory' variable
- Put B in memory
- Put A in B
- Put memory in A


## PARSING
### Strings to integers
- Split string into array
- Create an object that contains string digit keys and number digit values
- Replace string values in array with number values using object
- Loop through the array, from last to first index
  * On each iteration, multiply currentDigit with appropriate power of 10
  * Sum all multiplied digits

## PALINDROMES
- If evaluating numeric palindromes, convert to string
- If requirement is case insensitive, convert strings to lowercase 
- Split string into array
- Reverse array
- Join array into string
- Check if originalStr === reversedStr

## SUBSTRINGS
- Outer loop: for (let outerChar = 0; outerChar < inputStr.length; outerChar += 1)
  - Inner loop: for (let innerChar = outerChar, innerChar < inputStr.length; innerChar += 1)
    - On every iteration
        * add innerChar to currStr
        * push currStr to substrings array

## TIME/CLOCK PROBLEMS
- Consider that there are 1440 mins in a day / 360 degrees in a circle
- This is continuous => mins before can be translated into mins after (3 mins before = 1437 mins after)

## MATCHING PARENTHESES 
### balanced score
- Loop through chars in the string
  * IF char is opening bracket
      Increase balanceScore by 1
  * IF char is closing bracket
    Decrease balanceScore by 1
  * IF balanceScore < 0
      string is not balanced
- IF balanced score !== 0
    string is not balanced
- ELSE
    string is balanced

### Queues
- Loop through chars in the string
  * IF char is opening bracket
      add char to queue
  * IF char is closing bracket && 
      pop last element from queue
      IF popped element is NOT an opening bracket
        string is not balanced
- IF there are any elements left in the queue
    string is not balanced
- ELSE 
    string is balanced

- If problem uses mixed brackets (round, square and curly), use a single queue for all of them


## EXTRACTING DIGITS FROM INT
### Using string methods
- Convert int to string
- Split string into array
- Convert all digits in array back from strings to numbers

### Without string methods
- SET remainder = int
- SET reversedDigits = [] (digits will be peeled off from last to first)
- WHILE remainder > 0
    digit = remainder % 10
    remainder = (remainder - digit) / 10
    push digit to reversedDigit
- Reverse reversedDigits (to get correct order of digits)

- Alternatively, use .shift() rather than .push() to add digits to array, which eliminates need to reverse


## ROTATING DIGITS
- Convert number to string
- Slice into rotating and non-rotating parts as required
- Split rotating digits into array
- Rotate left
  * Remove first digit
  * Shift remaining digits left
  * Apped removed digit
- Rotate right
  * Remove last digit
  * Shift remaining digits right
  * Prepend removed digit
- Join rotated digits into string
- Concatenate rotating and non-rotating parts


