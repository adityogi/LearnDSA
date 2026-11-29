// A short platform bridge, ordered by the ideas introduced in this course.
export const leetCodeReadyAfter = 10;
export const dsaReadyAfter = 12;

export const firstEasyProblems = [
  {
    number: 2235, title: 'Add Two Integers', after: 10, idea: 'Return a value from a function.',
    prompt: 'Given 12 and 5, what should the method return? Try a negative number next.',
    leetcode: 'https://leetcode.com/problems/add-two-integers/', local: 'sum-two'
  },
  {
    number: 1480, title: 'Running Sum of 1d Array', after: 10, idea: 'Keep one growing total while scanning a vector.',
    prompt: 'Trace [1, 2, 3, 4] into [1, 3, 6, 10]. What must you remember between positions?',
    leetcode: 'https://leetcode.com/problems/running-sum-of-1d-array/', local: 'array-max'
  },
  {
    number: 412, title: 'Fizz Buzz', after: 10, idea: 'Combine a loop, conditions, and strings.',
    prompt: 'Why must the “divisible by both” case come before the individual cases?',
    leetcode: 'https://leetcode.com/problems/fizz-buzz/', local: 'even-odd'
  },
  {
    number: 704, title: 'Binary Search', after: 14, idea: 'Use sorted order to discard half the candidates.',
    prompt: 'For target 9 in [-1, 0, 3, 5, 9, 12], which half survives each comparison?',
    leetcode: 'https://leetcode.com/problems/binary-search/', local: 'binary-search'
  },
  {
    number: 217, title: 'Contains Duplicate', after: 15, idea: 'Recognize repeated values with a hash set.',
    prompt: 'First describe an every-pair check. What could you remember to avoid checking the same values again?',
    leetcode: 'https://leetcode.com/problems/contains-duplicate/',
    neetcode: 'https://neetcode.io/problems/duplicate-integer/question?list=neetcode250', local: 'frequency'
  },
  {
    number: 344, title: 'Reverse String', after: 17, idea: 'Move two pointers from opposite ends.',
    prompt: 'Which characters should swap first? When do the two positions meet?',
    leetcode: 'https://leetcode.com/problems/reverse-string/', local: 'reverse-string'
  }
];

export const dsaFoundations = [
  ['Data structures', 'A way to organize values so operations are easier. A vector keeps items in order; a hash set remembers which values appeared; a graph stores connections.'],
  ['Algorithms', 'A repeatable method for a task. A scan checks each value; binary search uses sorted order to discard half the candidates.'],
  ['Correctness', 'Explain why every step preserves a rule. For binary search: if the answer exists, it stays inside the remaining range.'],
  ['Complexity', 'Estimate how work and memory grow with input size n. One scan is O(n); every pair is O(n²); repeated halving is O(log n).']
];

export const dsaMath = [
  ['Count pairs', 'For n values, an every-pair check tries n(n−1)/2 pairs. With n=1000, that is 499,500 checks.'],
  ['Count halvings', '32 = 2⁵. Halving a search range of 32 candidates about five times reaches one; in general that is O(log₂ n).'],
  ['Reuse sums', 'For [2, 4, 3], prefix totals are [0, 2, 6, 9]. Sum from index 1 through 2 is 9−2=7.'],
  ['Build from smaller answers', 'If you can take 1 or 2 stairs, ways(i)=ways(i−1)+ways(i−2), because the last move came from one of those steps.']
];
