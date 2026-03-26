# JS119 STUDY GUIDE
## Specific Topics of Interest
In general, you should be familiar with JavaScript syntax and operators. You should also be able to clearly explain, talk about, or demonstrate the following topics:

### String.prototype methods: 
#### charAt
  * returns the character of the string on which the method is called
  * the character is located at the index position specified by the integer that's passed in as an argument
  (a) The argument is converted to an integer
  (a) If the specified index position is out of range, it will return an empty string
#### charCodeAt
  * returns the **unix code** of a character that contained in the string on which the method is called
  (c) **unix code** = **UTF-16** code
  * the character is located at the index position specified by the integer that's passed in as an argument
  (a) if the specified index is out of range it will return NaN
#### concat:
  * returns a new string in which the string passed as in as an argument is appended to the string on which the method is called
  (a) can take multile arguments that will be appended to the string on which the method is called
#### includes:
  * returns a boolean that indicates whether the string on which the method is called contains a substring passed to the method as an argument
  (c) does **not** take a regex
#### split:
  * returns an array of strings, each of which represents a constituent part of the string on which the method is called
  * the string on which the method is called is split into constituent parts based on the delimiter specified as the argument for this method
  (a) calling .split() with no arguments returns ['original string']
  (a) the separator can be a string or regex
#### trim: 
  * returns a new string in which all spaces from the beginning and ending of the string on which the method is called are removed
  (a) removes white space of all types (spaces, tabs, newlines)

### Array.prototype methods: 
#### concat 
- non-mutating method
- returns a new array in which the elements contained in the array that's passed in as an argument are appended to the elements contained in the array on which the method is called
(a) can take multiple arguments (arrays or values)

#### every
- non-mutating method
- returns a boolean that indicates whether all of the elements of the array on which the method is called satisfy the callback function
(a) when called on an empty array, it will return true

#### fill 
(a) mutating method
(a) replaces the values contained in the elements at a specified range of indices (specified in the arguments) to a static value (also specified in the arguments)
(a) returns the modified array

#### filter 
- non-mutating method
- returns a shallow-copy of the array on which the method is called that only contains a selected number of element from the original array
- the shallow copy only contains the array elements that satisfy the callback function

#### find 
(a) non-mutating method
(a) returns the value of the first element contained in the array on which it is called for which the callback function is satisfied
(a) returns undefined if no elements match

#### findIndex 
(a) non-mutating method
(a) returns the index position of the first element in the array on which it is called for which the value satisfies the callback
(a) returns -1 if no elements match

#### forEach
- non-mutating method
- doesn't return anything (return value is undefined)
- iterates over the array elements
- on every iteration, the method iterates a callback function which can take the current element as an argument
(a) the callback can take up to three arguments (element, index and the array itself)

##### includes
- non-mutating method
- returns a boolean that indicates whether the array on which the method is called contains any elements that equal the value that's passed into the method as an argument

#### indexOf
- non-mutating method
- returns an integer that represents the index position of the first element in the array whose value equals the value of the argument that's passed to the method
(a) uses strict equality
(a) returns -1 if no element is found

#### join
- non-mutating method
- returns a string in which all elements in the array are concatenated and separated by the delimiter (string) specified by the argument that's passed to the method
- when no argument is passed, a comma is used as the default delimiter

#### map
- non-mutating method
- iterates through the elements of the array on which it is called
- on every iteration, the current element is passed into the callback function as an argument
- the return value of the callback function is added to a new array
- returns the new array after the last iteration

#### pop
- mutating method
- removes the element located in the final index position of the array on which the method is called
- returns value of the element that was removed
- reduces the length of the array on which it is called by 1
(a) returns undefined if the array is empty

#### push
- mutating method
- appends the value passed as an argument to the array on which it is called as a new element
- increases the length of the array on which it is called by 1
- returns the new length of the array
(a) can take multiple elements

#### reverse
- mutating method
- doesn't take any arguments
- reverses the order of the elements in the array on which it is called
(a) returns the same array object, which is now reversed

##### shift
- mutating method
- removes the element located at index position 0 from the array on which it is called
- subtracts 1 from the index positions of the remaining elements (essentially shifting them one position to the left)
- reduces the length of the array on which it is called by 1
- returns the value of the element that was removed from the array

#### slice
- non-mutating method
- returns a new array that contains the elements from the original array located at the index positions between the two integers passed as arguments
- first integer (beginning index) is inclusive, the second integer (last index) is exclusive
- if only one argument is passed in, it will copy all elements from the index position specified by the argument until the last element of the array
- if no arguments are passed in, it will return a shallow copy of the original array
(a) negative indices used as arguments count from the right (e.g. -2 represents the penultimate argument)

#### some
- non-mutating method
- returns a boolean that indicates whether at least one of the elements in the array on which the method is called statisfy the callback function
(a) returns false for an empty array
(a) short-circuits if it finds a matching element

#### sort
- mutating method
- sorts the elements in the array on which it is called based on the callback function
- the callback function takes two arguments
- if the return value of the callback function is negative, the first element will be placed before the second one
- if it is positive, the second element will be placed before the first one
- if the callback returns zero, the elements will not be swapped
(c) returns the same array object (now sorted)
(a) if the callback is omitted, elements will be sorted as strings in ascending lexicographical (dictionary) order

#### splice
- mutating method
- removes a specified number of consecutive elements from the array, starting from a specified index position (which is passed into the method as an argument)
- reduces the index of the elements that follow the removed elements by an integer equal to the number of elements removed from the array (essentially shifting them left so that all elements in the array are consecutive again)
- can optionally reinsert new elements into array into the positions from which an element was removed
- returns a new array that contains the values of all elements removed from the array on which it was called

#### unshift
- mutating method
- increases the index positions of all existing elements in the array on which it is called by 1 (esssentially shifting all of them one place to the right)
- adds the value of the arguments that's passed to the method to the array as an element at index position 0
- increases the length of the array by 1
- returns the new length of the array
(a) can take multiple arguments

### Object methods:
#### keys
- static method that takes an object as an argument
- returns an array that contains all of the keys of the object that has been passed in as an argument

#### values
- static method that takes an object as an argument
- returns an array that contains all of the values of the object that has been passed in as an argument

#### entries
- static method that takes an object as an argument
- returns an array that contains one nested subarray for every key-value pair in the object that has been passed in as an argument
- the first element of each nested array will contain the key
- the second element of each nested array contains the corresponding value

### assign
(a) static object method that takes a target argument (object) and one or more source arguments (objects)
(a) copies the enumerable own properties of the source argument into the target argument
(a) returns the target object

### freeze
- static method that takes an object as an argument
- ensures that the properties of the object cannot be mutated
- if the properties are objects themselves, their respective properties can still be modified (they would need to be frozen through a separate call of this method)


### arrays, sparse arrays, empty arrays, arrays as objects
#### arrays
- iterable collections of elements
- marked by []
- elements separated by ,
- elements can vary in type
- uses zero-based indexing
(c) indices are integers
(C) indices are technically strings, but they can be treated as numbers
(a) indices are non-negative integer property names
- elements can be referenced by array[index] notation
(c) elements are contiguous
(C) Better: “indices are conceptually continuous from 0 up to length - 1 in a typical dense array.”
- there's a set of instance methods that can be called on arrays
- there's a set of static methods that take an array as an argument
(c) have a specified length, which indicates the number of elements in the array
  * length can be accessed as an object property since arrays are objects
(C) for sparse arrays length is not necessarily equal to the number of actual elements. length is 1 + highest numeric index, not a count of “filled slots”.
(C) So you might say: “length is 1 plus the largest numeric index, which usually equals the number of elements in a dense array, but not in sparse arrays.”
- referencing an element that is out of range returns undefined
(a) array elements can also be set to undefined
(a) elements that are set to undefined by iterating methods
(a) holes (i.e. elements that are not set to any value) are skipped by iterating methods


#### sparse arrays
- gaps in the array can exist, e.g. if index positions at 0, 1 and 3 are filled while position 2 is empty
- referencing an element that has not been defined will return undefined

#### arrays as objects
- arrays are technically stored as objects
- the array indices are stored as keys
- in addition to the indices, array object can have additional properties
- keys for those properties don't have to be numbers
- by default, arrays have a property called 'length' which contain the number of elements in the array
- object methods can be used on arrays, but not vice versa (array methods make assumptions about numeric indices and length)

#### empty arrays
- empty arrays have length === 0
- referencing any element in an empty array will return undefined
(a) array methods can behave in specific ways on empty arrays
  * [].every(...) → true
  * [].some(...) → false
  * [].map(...) → []


### iteration, break, continue, for...in
- iterable collections (strings, arrays) can be iterated over
(a) plain objects are not iterable by default, only with for ... in
- iterations means going through the elements in an iterable collection step by step (one by one (or in larger increments)
- loops are a common method of iteration (for, while, do while)
- break statements inside the loop cause the loop iteration to terminate
- continue statements inside the loop cause the loop to directly skip to the next iteration and skip the remaining code in the currect iteration
- break and continue statements don't work with iterating methods such as .forEach(), .map()
  * in .forEach() a return statements returns from the callback, not from the loop iterating over the array
- for ... in loops loop over all the keys in an object
(C) for ... in loops loop over all the **enumerable property keys** of an object
(a) when used on an array, for ... in will loop over all properties of the array, including length and other properties
- for ... of loops can be used to iterate through arrays and strings

### filtering and transformation
- filtering means iterating through the elements in an iterable collection and selecting certain elements from that collection based on a criterion
- a common way to do so is using the .filter() method, which selects elements based on the return value of a callback function
- elements for which the callback function returns a truthy value are kept
- transformation means changing the elements in an iterable collection by performing a specific operation on each element
- a common way to do so is using the .map() method, which returns a new array and transforms the elements of the array on which it is called by using a callback function

### nested data structures
- nested data structures are inner data structures that are contained within outer data structures
- when accessing elements in inner data structures, the out data structures are referenced first, then the inner data structures
- e.g. to get [[1, 3], [4, 2, 5]], to get the value 5 would be array[1][2] 
- nested data structures can be created using arrays and objects

### nested iteration
- since elements in inner data structures can only be accessed by referencing the outer data structures first, looping over elements in inner data structures necessitates looping over the outer data structure first
- this results in a nested array

### shallow and deep copy
- shallow copy may occur when copying a nested data structure and only the outer data structure is copied, while the inner data structures are still shared between the original outer data structure and the copy
- the elements that contain inner data structures actually contain references to the inner data structures, not the inner data structures themselves
- when making a shallow copy of a data structure, the references to any nested data structures are also copied
- this means that the copied outer data structure will contain references that point to the same nested data structures as the original outer data structure
- as a result, mutating data structures nested in the shallow copy will also mutate the nested data structures contained within the original outer data structure
- a deep copy means that the resulting copy will also contain copies of the inner data structures, not just a copy of the outer data structure
- as a result, mutatting the inner data structures in a deep copy doesn't affect the inner data structures contained within the original outer data structure
(a) Typical shallow-copy operations: slice, concat, spread syntax ([...]), Object.assign (for objects).

### first-class functions
- functions are first-class values in JS, which means that functions work like any other value 
- they can be assigned to variables
- they can be passed around as arguments to other functions
- they serve as return values for other functions

### higher-order functions
- higher order functions are functions that either take other one or more functions as arguments or return other functions

### method chaining
- method chaining occurs when several methods are called consecutively
- the first method is called on a string, array or object
- the second method is called on the return value of the first method
- the chain continues as additional methods are called on the return values of their predecessor in the chain


## Core Skills You Should Master
To be successful, especially during the interview, you should feel confident in the following skills:

- General programming fluency with basic and intermediate JavaScript.
- Ability to problem solve and decompose the problem description into technical concepts.
- Ability to speak clearly and with precision while coding.
- Working with simple data structures like list, tuples, dictionaries, sets and frozensets.
- How to iterate over a list, string, or a dictionary's properties, and know exactly how to control the iteration flow. Specifically, understand when to use break and continue.
- Manipulating list, sets and dictionaries. 

### For example, an exercise might be:
- "reverse a list without using the built-in list.reverse method"
- "select the element out of the list if its index is a Fibonacci number,"
- "write a function that removes every other element from a list"
