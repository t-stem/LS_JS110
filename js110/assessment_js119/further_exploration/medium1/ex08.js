/*
In the previous exercise, we developed a recursive solution for computing the nth Fibonacci number. In a language that is not optimized for recursion, some (but not all) recursive functions can be extremely slow and may require massive quantities of memory and/or stack space. If you tested for bigger nth numbers, you might have noticed that getting the 50th fibonacci number already takes a significant amount of time.

Fortunately, every recursive function can be rewritten as a non-recursive (or procedural) function.

Rewrite your recursive fibonacci function so that it computes its results without using recursion.

PROBLEM:
- input: nth Fibonacci number (int n)
- output: nth Fibonacci number

*/

let sequence = [null, 1, 1];

function fibonacciMEMO(n) {
  if (sequence[n]) return sequence[n];

  let n1 = sequence[n - 1] || fibonacciMEMO(n - 1);
  let n2 = sequence[n - 2];

  sequence[n] = n1 + n2;

  return n1 + n2;
}

function fibonacci(n) {
  if (sequence[n]) return sequence[n];

  for (let i = 3; i <= n; i += 1) {
    sequence[i] = sequence[i - 1] + sequence[i - 2];
  }

  return sequence[n];
}


console.log(fibonacciMEMO(20));       // 6765
console.log(fibonacciMEMO(50));       // 12586269025
console.log(fibonacciMEMO(75));       // 2111485077978050