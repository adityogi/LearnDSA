// A self-paced platform bridge, ordered by the ideas introduced in this course.
export const leetCodeReadyAfter = 10;
export const dsaReadyAfter = 12;

export const externalStages = [
  { id: 'first', title: 'First programs', description: 'Practise decisions, loops, strings, and the first online-judge format.' },
  { id: 'linear', title: 'Core linear patterns', description: 'Use sorting, hashing, prefixes, pointers, and windows before harder structures.' },
  { id: 'structures', title: 'Recursion and structures', description: 'Build confidence with choices, links, stacks, queues, and trees.' },
  { id: 'graphs-dp', title: 'Graphs and dynamic programming', description: 'Explore connected states and derive answers from smaller subproblems.' }
];

// Titles and short learning prompts are original; the platform keeps each problem statement.
// after is a recommended prerequisite, not a hard gate.
export const externalProblemPath = [
  {id:'cf-4a',stage:'first',platform:'Codeforces',number:'4A',title:'Watermelon',after:3,difficulty:'Beginner',pattern:'Conditions and edge cases',why:'An even number still needs a boundary check.',prompt:'Try weights 2, 4, and 7 before writing the condition.',url:'https://codeforces.com/problemset/problem/4/A',local:'even-odd'},
  {id:'cses-1068',stage:'first',platform:'CSES',number:'1068',title:'Weird Algorithm',after:4,difficulty:'Beginner',pattern:'Loop simulation and integer range',why:'Trace changing state and notice when int can overflow.',prompt:'Trace 6 by hand. What type safely stores intermediate values?',url:'https://cses.fi/problemset/task/1068/'},
  {id:'cses-1069',stage:'first',platform:'CSES',number:'1069',title:'Repetitions',after:8,difficulty:'Beginner',pattern:'String scan',why:'Keep a current run and a best run in one pass.',prompt:'Trace a string with one character and a run at the end.',url:'https://cses.fi/problemset/task/1069/'},
  {id:'lc-2235',stage:'first',platform:'LeetCode',number:'2235',title:'Add Two Integers',after:10,difficulty:'Easy',pattern:'Function return',why:'Meet the class and method wrapper with a tiny task.',prompt:'What should the method return for 12 and 5? Try a negative input.',url:'https://leetcode.com/problems/add-two-integers/',local:'sum-two'},
  {id:'lc-1480',stage:'first',platform:'LeetCode',number:'1480',title:'Running Sum of 1d Array',after:12,difficulty:'Easy',pattern:'Vector scan',why:'Carry one growing total through a sequence.',prompt:'Trace [1, 2, 3, 4] without looking at code.',url:'https://leetcode.com/problems/running-sum-of-1d-array/',local:'array-max'},
  {id:'lc-412',stage:'first',platform:'LeetCode',number:'412',title:'Fizz Buzz',after:12,difficulty:'Easy',pattern:'Loop and conditions',why:'Combine repetition, divisibility, and output strings.',prompt:'Why must the case divisible by both come first?',url:'https://leetcode.com/problems/fizz-buzz/',local:'even-odd'},
  {id:'lc-704',stage:'linear',platform:'LeetCode',number:'704',title:'Binary Search',after:14,difficulty:'Easy',pattern:'Sorted search invariant',why:'Discard half while keeping the possible answer in range.',prompt:'Track left, middle, and right for target 9.',url:'https://leetcode.com/problems/binary-search/',local:'binary-search'},
  {id:'lc-217',stage:'linear',platform:'LeetCode',number:'217',title:'Contains Duplicate',after:15,difficulty:'Easy',pattern:'Hash set',why:'Replace an every-pair check with remembered values.',prompt:'What does the set know after each element?',url:'https://leetcode.com/problems/contains-duplicate/',local:'frequency'},
  {id:'lc-242',stage:'linear',platform:'LeetCode',number:'242',title:'Valid Anagram',after:15,difficulty:'Easy',pattern:'Frequency counting',why:'Compare character counts rather than trying every ordering.',prompt:'How do different string lengths affect your plan?',url:'https://leetcode.com/problems/valid-anagram/',local:'frequency'},
  {id:'lc-1',stage:'linear',platform:'LeetCode',number:'1',title:'Two Sum',after:15,difficulty:'Easy',pattern:'Complement lookup',why:'Derive a hash-map lookup from the slow pair search.',prompt:'For each value, what complement would finish the pair?',url:'https://leetcode.com/problems/two-sum/',local:'frequency'},
  {id:'lc-303',stage:'linear',platform:'LeetCode',number:'303',title:'Range Sum Query - Immutable',after:16,difficulty:'Easy',pattern:'Prefix sums',why:'Precompute once to answer repeated range questions.',prompt:'Why does an empty prefix simplify a query from index zero?',url:'https://leetcode.com/problems/range-sum-query-immutable/',local:'prefix-query'},
  {id:'lc-344',stage:'linear',platform:'LeetCode',number:'344',title:'Reverse String',after:17,difficulty:'Easy',pattern:'Opposite-end pointers',why:'Swap in place while the pointers move inward.',prompt:'Which pair swaps first, and when should you stop?',url:'https://leetcode.com/problems/reverse-string/',local:'reverse-string'},
  {id:'lc-283',stage:'linear',platform:'LeetCode',number:'283',title:'Move Zeroes',after:17,difficulty:'Easy',pattern:'Read and write pointers',why:'Preserve order while compacting useful values.',prompt:'What does the write position mean after each read?',url:'https://leetcode.com/problems/move-zeroes/'},
  {id:'lc-121',stage:'linear',platform:'LeetCode',number:'121',title:'Best Time to Buy and Sell Stock',after:18,difficulty:'Easy',pattern:'Running minimum',why:'Track the best earlier buy price in one scan.',prompt:'Can the selling day ever come before the buying day?',url:'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/'},
  {id:'lc-3',stage:'linear',platform:'LeetCode',number:'3',title:'Longest Substring Without Repeating Characters',after:18,difficulty:'Medium',pattern:'Variable sliding window',why:'Expand, then shrink until the window is valid again.',prompt:'What condition forces the left side to move?',url:'https://leetcode.com/problems/longest-substring-without-repeating-characters/',local:'max-window'},
  {id:'lc-560',stage:'linear',platform:'LeetCode',number:'560',title:'Subarray Sum Equals K',after:18,difficulty:'Medium',pattern:'Prefix sum and hash map',why:'Negative values break the usual growing-window shortcut.',prompt:'How many earlier prefix sums could pair with this one?',url:'https://leetcode.com/problems/subarray-sum-equals-k/',local:'prefix-query'},
  {id:'lc-78',stage:'structures',platform:'LeetCode',number:'78',title:'Subsets',after:20,difficulty:'Medium',pattern:'Backtracking',why:'Practice choose, explore, and undo on a small search tree.',prompt:'Draw the choices for two elements before coding.',url:'https://leetcode.com/problems/subsets/',local:'subset-sum-count'},
  {id:'lc-876',stage:'structures',platform:'LeetCode',number:'876',title:'Middle of the Linked List',after:21,difficulty:'Easy',pattern:'Fast and slow pointers',why:'Two traversal speeds locate the middle without counting first.',prompt:'Trace both pointers on odd and even list lengths.',url:'https://leetcode.com/problems/middle-of-the-linked-list/',local:'linked-sum'},
  {id:'lc-206',stage:'structures',platform:'LeetCode',number:'206',title:'Reverse Linked List',after:21,difficulty:'Easy',pattern:'Pointer rewiring',why:'Change links while preserving the unvisited remainder.',prompt:'Which pointer must be saved before changing next?',url:'https://leetcode.com/problems/reverse-linked-list/',local:'linked-sum'},
  {id:'lc-20',stage:'structures',platform:'LeetCode',number:'20',title:'Valid Parentheses',after:22,difficulty:'Easy',pattern:'Stack',why:'The latest unmatched opener must close first.',prompt:'What remains on the stack after each character?',url:'https://leetcode.com/problems/valid-parentheses/',local:'balanced'},
  {id:'lc-739',stage:'structures',platform:'LeetCode',number:'739',title:'Daily Temperatures',after:22,difficulty:'Medium',pattern:'Monotonic stack',why:'Keep unresolved days until a warmer one arrives.',prompt:'Why store indices rather than temperatures alone?',url:'https://leetcode.com/problems/daily-temperatures/'},
  {id:'lc-104',stage:'structures',platform:'LeetCode',number:'104',title:'Maximum Depth of Binary Tree',after:24,difficulty:'Easy',pattern:'Recursive tree depth',why:'A node answer follows from its two child answers.',prompt:'What depth should an empty tree return?',url:'https://leetcode.com/problems/maximum-depth-of-binary-tree/'},
  {id:'lc-102',stage:'structures',platform:'LeetCode',number:'102',title:'Binary Tree Level Order Traversal',after:24,difficulty:'Medium',pattern:'Queue by level',why:'Process one queue-sized layer at a time.',prompt:'When should the current level size be measured?',url:'https://leetcode.com/problems/binary-tree-level-order-traversal/'},
  {id:'lc-98',stage:'structures',platform:'LeetCode',number:'98',title:'Validate Binary Search Tree',after:24,difficulty:'Medium',pattern:'Global BST bounds',why:'An ancestor constraint can reject an otherwise plausible child.',prompt:'Why is comparing a node only with its children insufficient?',url:'https://leetcode.com/problems/validate-binary-search-tree/',local:'bst-inorder'},
  {id:'lc-200',stage:'graphs-dp',platform:'LeetCode',number:'200',title:'Number of Islands',after:26,difficulty:'Medium',pattern:'Grid DFS or BFS',why:'Treat adjacent cells as a connected component.',prompt:'When should a cell become visited?',url:'https://leetcode.com/problems/number-of-islands/',local:'bfs-distance'},
  {id:'lc-994',stage:'graphs-dp',platform:'LeetCode',number:'994',title:'Rotting Oranges',after:26,difficulty:'Medium',pattern:'Multi-source BFS',why:'Start every source together and count distance layers.',prompt:'What belongs in the queue at minute zero?',url:'https://leetcode.com/problems/rotting-oranges/',local:'bfs-distance'},
  {id:'lc-207',stage:'graphs-dp',platform:'LeetCode',number:'207',title:'Course Schedule',after:26,difficulty:'Medium',pattern:'Topological sort',why:'A directed cycle prevents a complete prerequisite order.',prompt:'What happens to indegrees when you finish a course?',url:'https://leetcode.com/problems/course-schedule/',local:'course-order'},
  {id:'lc-70',stage:'graphs-dp',platform:'LeetCode',number:'70',title:'Climbing Stairs',after:28,difficulty:'Easy',pattern:'First DP recurrence',why:'Build the answer from the last one-step or two-step move.',prompt:'Write the recurrence and base cases before a loop.',url:'https://leetcode.com/problems/climbing-stairs/',local:'stairs'},
  {id:'lc-198',stage:'graphs-dp',platform:'LeetCode',number:'198',title:'House Robber',after:29,difficulty:'Medium',pattern:'Take or skip DP',why:'Compare two choices while reusing smaller answers.',prompt:'What do the best answers for the previous two houses mean?',url:'https://leetcode.com/problems/house-robber/',local:'stairs'},
  {id:'lc-322',stage:'graphs-dp',platform:'LeetCode',number:'322',title:'Coin Change',after:29,difficulty:'Medium',pattern:'Minimum-count DP',why:'See why a greedy coin choice can fail.',prompt:'Define the answer for amount zero first.',url:'https://leetcode.com/problems/coin-change/',local:'stairs'}
];

export const externalProblemById = new Map(externalProblemPath.map(problem => [problem.id, problem]));
export const externalStatuses = ['attempted', 'solved-with-help', 'solved-independently'];
export const externalReviewDays = [2, 7, 21, 60];
const reviewDate = (now, days) => new Date(new Date(now).getTime() + days * 86400000).toISOString();
export function setExternalStatus(entry = {}, status, now = new Date()) {
  if (!externalStatuses.includes(status)) throw new Error('Unknown external problem status.');
  return {status, note:entry.note || '', reviewStep:0, nextReviewAt:status === 'attempted' ? null : reviewDate(now, externalReviewDays[0])};
}
export function advanceExternalReview(entry, now = new Date()) {
  if (!entry || !entry.status?.startsWith('solved-')) throw new Error('Only solved problems can be reviewed.');
  const reviewStep = Math.min((entry.reviewStep || 0) + 1, externalReviewDays.length);
  return {...entry, reviewStep, nextReviewAt:reviewStep < externalReviewDays.length ? reviewDate(now, externalReviewDays[reviewStep]) : null};
}

// Small bridges keep the original 36-lesson order while making prerequisites explicit.
export const lessonLearningBridges = {
  1: {heading:'Plan before syntax',body:'For a new task, write three lines before code: what comes in, what must come out, and the steps in between. Dry-run those steps on one tiny example.'},
  2: {heading:'Choose a safe number type',body:'A C++ int usually holds values only up to about 2.1 billion. A loop can pass that limit even when its input is small. Trace the largest intermediate value and use long long when needed.'},
  3: {heading:'Test the boundary',body:'Write a normal case, the smallest allowed case, and one case just outside the tempting shortcut. A condition can be true while the full problem rule is still false.'},
  4: {heading:'Dry-run changing state',body:'Make a two-column table for each loop: the value before the iteration and the value after it. Check the first and last iterations before running code.'},
  11: {heading:'Choose a container by its job',body:'Use vector for ordered scanning, set for membership, map for keys kept in order, unordered_map for average constant-time lookup, and priority_queue for repeatedly taking an extreme. Estimate the cost of each operation you use.'},
  12: {heading:'Read constraints before optimizing',body:'A few dozen items may permit every-pair work; hundreds of thousands usually require a scan, sorting, or logarithmic search. State the simple correct approach first, then identify its repeated work.'},
  18: {heading:'When a sum window fails',body:'A sliding sum can move predictably when values are nonnegative. Negative values can make expansion or shrinking change the sum in the opposite direction. For arbitrary signed values and exact-sum counts, combine prefix sums with a frequency map.'},
  22: {heading:'Monotonic stack preview',body:'For a next-warmer-day question, keep indices of unresolved days on a stack. When a warmer value arrives, pop every day it resolves. Each index enters and leaves once, giving linear time.'},
  24: {heading:'Tree invariants across the whole branch',body:'For level order, process the queue one level at a time. For BST validation, a node must satisfy bounds inherited from every ancestor; comparing only with its immediate children can miss a violation.'},
  26: {heading:'Grid search and prerequisite order',body:'A grid is a graph when neighboring cells connect. Mark each cell visited as soon as it enters the queue. For directed prerequisites, repeatedly remove zero-indegree nodes; a cycle leaves some nodes unresolved.'},
  28: {heading:'Derive DP from recursion',body:'Name the state and the choices first. Write the recurrence and base cases, then memoize repeated calls. Only after that translate the same dependencies into a bottom-up table.'},
  29: {heading:'Explain each DP cell',body:'Before filling dp[i], say exactly what it means, which smaller states it reads, and why those choices cover every case. Test the smallest input and an impossible case.'}
};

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
