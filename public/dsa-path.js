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

export const dsaStarterTopics = [
  {
    id: 'binary-search', title: 'Binary search', after: 'After sorting in DSA lesson 13', lesson: 14,
    clue: 'The values are sorted, and you need to find a value or a boundary.',
    trace: 'Find 7 in [1, 3, 5, 7, 9]. Compare the middle, 5. Since 7 is larger, discard 1, 3, and 5. The next middle is 7.',
    tryThis: 'Why can you safely discard the left half after comparing with 5?',
    answer: 'Everything to the left is at most 5, so none of it can be 7.',
    cost: 'Each step halves the candidates: O(log n) time, O(1) extra space.'
  },
  {
    id: 'sliding-window', title: 'Sliding window', after: 'After two pointers in DSA lesson 17', lesson: 18,
    clue: 'The question asks about a contiguous part of an array or string.',
    trace: 'For [2, 1, 5, 1] and a window of 2, the first sum is 3. Slide right: remove 2 and add 5 to get 6. Slide again: remove 1 and add 1 to keep 6.',
    tryThis: 'What is the largest sum of any 2 neighboring values?',
    answer: '6. The windows [1, 5] and [5, 1] both sum to 6.',
    cost: 'Update one running sum per move: O(n) time, O(1) extra space.'
  },
  {
    id: 'bfs', title: 'BFS · breadth-first search', after: 'After graphs in DSA lesson 25', lesson: 26,
    clue: 'You need the fewest edges or steps in an unweighted graph.',
    trace: 'Let A connect to B and C; B connects to D; C connects to E. A queue visits A, then B and C, then D and E: one distance layer at a time.',
    tryThis: 'What is the minimum number of edges from A to E?',
    answer: '2 edges: A → C → E. BFS reaches every distance-1 node before distance-2 nodes.',
    cost: 'With an adjacency list, visit each node and edge once: O(V + E) time.'
  },
  {
    id: 'dfs', title: 'DFS · depth-first search', after: 'After graphs in DSA lesson 25', lesson: 26,
    clue: 'You need to explore a connected region, follow a path, or backtrack.',
    trace: 'On the same graph, choose B before C. Follow A → B → D, backtrack to A, then visit C → E. A stack or recursion remembers where to return.',
    tryThis: 'Why do you mark a node visited before exploring its neighbors?',
    answer: 'To avoid visiting it again through a cycle and getting stuck repeating work.',
    cost: 'With an adjacency list, visit each node and edge once: O(V + E) time.'
  }
];
