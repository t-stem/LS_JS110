/*
A triangle is classified as follows:

Equilateral: All three sides are of equal length.
Isosceles: Two sides are of equal length, while the third is different.
Scalene: All three sides are of different lengths.
To be a valid triangle, the sum of the lengths of the two shortest sides must be greater than the length of the longest side, and every side must have a length greater than 0. If either of these conditions is not satisfied, the triangle is invalid.

Write a function that takes the lengths of the three sides of a triangle as arguments and returns one of the following four strings representing the triangle's classification: 'equilateral', 'isosceles', 'scalene', or 'invalid'.

PROBLEM:
inputs: lengths of the three sides of a triangle
outputs:  one of the following four strings representing the triangle's classification: 'equilateral', 'isosceles', 'scalene', or 'invalid'.

explicit rules:
- the sum of the lengths of the two shortest sides must be greater than the length of the longest side, and every side must have a length greater than 0. If either of these conditions is not satisfied, the triangle is invalid.

EXAMPLES:

DATA STRUCTURES:
- [sides, sorted asc];

ALGORITHM:
SET sides = [sides]
Sort sides

IF any of the smallest side is zero or smaller
  RETRUN 'invalid'

IF isValid() is false
  RETURN 'invalid'

IF all sides are equal
  RETURN 'equilateral'
IF two sides are equal
  RETURN 'isosceles'
ELSE 
  RETURN 'scalene'


isValid([sorted sides])
IF sum of shortest two sides > longest side
  RETURN true
ELSE 
  RETURN false


*/

function isValid([short, mid, long]) {
  return short + mid > long;
}

function triangle(side1, side2, side3) {
  let sides = [side1, side2, side3].sort((a, b) => a - b);

  if (sides[0] <= 0) return 'invalid';

  if (!isValid(sides)) return 'invalid';

  if (side1 === side2 && side2 === side3) return 'equilateral';

  if (sides[0] === sides[1] || sides[1] === sides[2]) return 'isosceles';

  return 'scalene';
}

console.log(triangle(3, 3, 3));        // "equilateral" // all three sides equal
console.log(triangle(3, 3, 1.5));      // "isosceles"
console.log(triangle(3, 4, 5));        // "scalene"
console.log(triangle(0, 3, 3));        // "invalid" // one of the sides is zero
console.log(triangle(3, 1, 1));        // "invalid" // 