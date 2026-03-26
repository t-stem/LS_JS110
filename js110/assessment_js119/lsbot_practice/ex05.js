/* 
Create a function that takes an array of intervals and merges all overlapping intervals. 

An interval is represented as an array of two integers [start, end]. 

The function should return an array of the merged intervals, sorted by their start time.

For example, [1, 3] and [2, 6] overlap and should be merged into [1, 6].

PROBLEM:
- Input: array of intervals
- Output: an array of the merged intervals, sorted by their start time.

EXAMPLES

DATA STRUCTURES:
- [merged intervals]
- 


ALGORITHM:
- SET mergedIntervals = empty array
- LOOP through intervals starting with index 0, stop at penultimate index
    mergedInterval = currentInterval  
  IF mergedInterval and int[n+1] overlap
      mergedInterval = merge intervals
    ELSE
      push mergedInterval to mergedIntervals
- Sort mergedIntervals
- Return mergedIntervals

overlap

merge


*/

function overlap([min1, max1], [min2, max2]) {
  return max1 >= min2;
}

function merge([min1, max1], [min2, max2]) {
  let min = min1 < min2 ? min1 : min2;
  let max = max1 > max2 ? max1 : max2;

  return [min, max];
}

function mergeIntervals(intervals) {
  if (intervals.length === 0) return [];

  
  
  let output = [];
  let currentInterval = intervals[1];
  
  for (let i = 1; i < intervals.length; i += 1) {
    let previousInterval = intervals[i - 1];

    if (overlap(previousInterval, currentInterval)) {
      currentInterval = merge(previousInterval, currentInterval)
    } else {
      output.push(currentInterval);
      currentInterval = intervals[i];
    }
  }
  console.log(output);
}

const p = console.log;
const eq = (arr1, arr2) => JSON.stringify(arr1) === JSON.stringify(arr2);

let intervals = [[1, 3], [2, 6], [8, 10], [15, 18]]; // if end1 >= beg2
let expected = [[1, 6], [8, 10], [15, 18]];
p(eq(mergeIntervals(intervals), expected));

intervals = [[1, 4], [4, 5]];
expected = [[1, 5]];
p(eq(mergeIntervals(intervals), expected));

intervals = [[1, 5], [2, 4]];
expected = [[1, 5]];
p(eq(mergeIntervals(intervals), expected));

intervals = [[1, 10], [2, 3], [4, 5], [6, 7]];
expected = [[1, 10]];
p(eq(mergeIntervals(intervals), expected));

intervals = [];
expected = [];
p(eq(mergeIntervals(intervals), expected));

intervals = [[5, 8]];
expected = [[5, 8]];
p(eq(mergeIntervals(intervals), expected));