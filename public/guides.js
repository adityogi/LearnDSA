// Original, short companion examples and reasoning prompts. These supplement the 36 lessons.
export const cppExamples = {
  1: [{title:'Change one line', predict:'What changes if you print two lines?', explain:'Execution runs statements in order. Each newline moves the cursor.', code:`#include <iostream>
int main() {
  std::cout << "First line\\n";
  std::cout << "Second line\\n";
}`}],
  2: [{title:'Input becomes output', predict:'Try input 7 3. What is printed?', explain:'cin stores values in a and b; the expression is evaluated only when cout runs.', code:`#include <iostream>
int main() {
  int a, b;
  std::cin >> a >> b;
  std::cout << "Difference: " << a - b << "\\n";
}`}],
  3: [{title:'Boundary decisions', predict:'What happens for score 49, 50, and 51?', explain:'Testing the exact boundary catches an off-by-one condition.', code:`#include <iostream>
int main() {
  int score;
  std::cin >> score;
  if (score >= 50) std::cout << "Pass\\n";
  else std::cout << "Try again\\n";
}`}],
  4: [{title:'Count with a loop', predict:'How many additions happen when n is 0?', explain:'The loop body runs while i <= n. For n = 0 it never runs.', code:`#include <iostream>
int main() {
  int n;
  std::cin >> n;
  int total = 0;
  for (int i = 1; i <= n; ++i) total += i;
  std::cout << total << "\\n";
}`}],
  5: [{title:'A function with a result', predict:'Trace doubleOf(4) before reading the next line.', explain:'The parameter is a local copy. return hands the computed value to the caller.', code:`#include <iostream>
int doubleOf(int x) { return 2 * x; }
int main() {
  int answer = doubleOf(4);
  std::cout << answer + 1 << "\\n";
}`}],
  6: [{title:'Print to isolate a bug', predict:'Why does the loop print three values?', explain:'Temporary logging reveals the value before and after each update.', code:`#include <iostream>
int main() {
  int total = 0;
  for (int i = 0; i < 3; ++i) {
    total += i;
    std::cerr << "i=" << i << " total=" << total << "\\n";
  }
  std::cout << total << "\\n";
}`}],
  7: [{title:'Scan a vector', predict:'What if the vector contains only -4 and -2?', explain:'Initialize best from an actual element, not zero, to handle all-negative input.', code:`#include <iostream>
#include <vector>
int main() {
  std::vector<int> values{-4, -2, -9};
  int best = values[0];
  for (int x : values) if (x > best) best = x;
  std::cout << best << "\\n";
}`}],
  8: [{title:'Count characters', predict:'Does a space count as a character?', explain:'std::getline reads a whole line; size() includes its spaces.', code:`#include <iostream>
#include <string>
int main() {
  std::string line;
  std::getline(std::cin, line);
  std::cout << line.size() << "\\n";
}`}],
  9: [{title:'A reference changes the original', predict:'What prints after addOne(value)?', explain:'int& refers to the caller’s variable. A plain int parameter would receive a copy.', code:`#include <iostream>
void addOne(int& number) { ++number; }
int main() {
  int value = 5;
  addOne(value);
  std::cout << value << "\\n";
}`}],
  10: [
    {title:'Encapsulation: protect an invariant', predict:'Can balance ever become negative?', explain:'private keeps state behind methods. withdraw checks the rule before changing it.', code:`#include <iostream>
class Wallet {
  int balance = 0;
public:
  void deposit(int amount) { if (amount > 0) balance += amount; }
  bool withdraw(int amount) {
    if (amount <= 0 || amount > balance) return false;
    balance -= amount;
    return true;
  }
  int getBalance() const { return balance; }
};
int main() {
  Wallet w;
  w.deposit(50);
  std::cout << w.withdraw(70) << " " << w.getBalance() << "\\n";
}`},
    {title:'Constructor: begin valid', predict:'Why can the object report its name immediately?', explain:'The initializer list sets members when the object is created. const methods promise not to change state.', code:`#include <iostream>
#include <string>
class Student {
  std::string name;
  int mark;
public:
  Student(std::string n, int m) : name(n), mark(m) {}
  void show() const { std::cout << name << ": " << mark << "\\n"; }
};
int main() { Student student("Asha", 91); student.show(); }`},
    {title:'Composition: a class owns another', predict:'Which object stores the battery level?', explain:'A Phone has a Battery. Use composition for a has-a relationship.', code:`#include <iostream>
class Battery {
  int percent = 100;
public:
  void use() { if (percent > 0) --percent; }
  int level() const { return percent; }
};
class Phone {
  Battery battery;
public:
  void call() { battery.use(); }
  int charge() const { return battery.level(); }
};
int main() { Phone p; p.call(); std::cout << p.charge() << "\\n"; }`},
    {title:'Polymorphism: one interface, different behavior', predict:'Why does speak() call Dog’s method through Animal&?', explain:'virtual dispatch chooses the implementation of the actual object. A virtual destructor makes base-class deletion safe.', code:`#include <iostream>
class Animal {
public:
  virtual ~Animal() = default;
  virtual void speak() const { std::cout << "sound\\n"; }
};
class Dog : public Animal {
public:
  void speak() const override { std::cout << "woof\\n"; }
};
int main() { Dog dog; Animal& animal = dog; animal.speak(); }`}
  ],
  11: [{title:'Count with a map', predict:'What is the count of 2?', explain:'The key is the value; the mapped integer is its frequency. Each lookup is average O(1).', code:`#include <iostream>
#include <unordered_map>
int main() {
  std::unordered_map<int, int> counts;
  for (int x : {2, 4, 2, 2}) ++counts[x];
  std::cout << counts[2] << "\\n";
}`}],
  12: [{title:'Compare growth, not seconds', predict:'Which loop does more work for n = 100?', explain:'One loop does about n steps; nested loops do about n². Constants matter in practice, but growth predicts scaling.', code:`#include <iostream>
int main() {
  int n = 100;
  int linear = 0, quadratic = 0;
  for (int i = 0; i < n; ++i) ++linear;
  for (int i = 0; i < n; ++i)
    for (int j = 0; j < n; ++j) ++quadratic;
  std::cout << linear << " " << quadratic << "\\n";
}`}]
};

// Each guide starts from the brute-force idea, explains the useful invariant, then states cost.
export const dsaGuides = {
  13: {pattern:'Sorting', clue:'The order of values matters more than their original positions.', brute:'Compare every pair directly: O(n²).', derive:'Sort once, then nearby values become neighbors. For minimum gap, only adjacent sorted values need checking: any value between two nonadjacent values gives an equal or smaller gap.', cost:'O(n log n) time for sorting; O(1) extra space after sorting in place, ignoring sort internals.', edges:'One value, duplicates, negative values.'},
  14: {pattern:'Binary search', clue:'The input is sorted and each comparison can discard half the remaining range.', brute:'Scan every element: O(n).', derive:'Keep [left,right] as the only possible answer range. Compare the middle. If it is too small, everything to its left is too small. The range halves each step.', cost:'O(log n) time, O(1) space. After k steps roughly n/2^k items remain, so k ≈ log₂ n.', edges:'Empty input, first/last item, absent target, duplicates.'},
  15: {pattern:'Hashing', clue:'You need to count or find a value repeatedly.', brute:'For each value, scan all earlier values: O(n²).', derive:'Store frequency by key while reading. Each new occurrence updates one entry. Explain what each key and count mean.', cost:'Average O(n) time and O(u) space for u distinct values; unordered-map worst cases can be slower.', edges:'Empty list, repeated and negative keys.'},
  16: {pattern:'Prefix sums', clue:'Many questions ask for totals over overlapping ranges.', brute:'Sum every requested range from scratch: O(nq).', derive:'Let P[0]=0 and P[i+1]=P[i]+a[i]. Then sum(l..r)=P[r+1]-P[l], because the earlier prefix cancels.', cost:'O(n+q) time and O(n) space for q queries.', edges:'l=0, single-element ranges, large totals that need long long.'},
  17: {pattern:'Two pointers', clue:'A sorted array lets a comparison tell which end to move.', brute:'Try every pair: O(n²).', derive:'With left and right at the ends, if the sum is too small move left; moving right cannot increase it. If too large, move right. Maintain that discarded pairs cannot work.', cost:'O(n) time after sorting; O(1) extra space. Sorting first costs O(n log n).', edges:'No pair, duplicates, negative numbers, one element.'},
  18: {pattern:'Sliding window', clue:'Adjacent fixed-size ranges share almost all elements.', brute:'Sum each k-length window separately: O(nk).', derive:'Keep the current sum. Sliding right removes a[left] and adds a[right], so newSum=oldSum-a[left]+a[right].', cost:'O(n) time and O(1) space.', edges:'k=1, k=n, all negative values.'},
  19: {pattern:'Recursion', clue:'The problem becomes the same smaller problem.', brute:'Write every repeated case by hand, which does not scale.', derive:'Define the function result for n, specify a base case, and show how one call reduces n. Trust the smaller call’s result, then combine it.', cost:'For factorial, O(n) time and O(n) call-stack space.', edges:'n=0, invalid negative input, overflow.'},
  20: {pattern:'Backtracking', clue:'You must explore choices, then undo them before trying another.', brute:'Generate every candidate and test it afterward.', derive:'At each position choose or skip. The recursion tree has two branches per element; restore temporary state when returning.', cost:'O(2^n) states for subsets, often O(n) recursion space excluding output.', edges:'Empty set, duplicate values, pruning only when justified.'},
  21: {pattern:'Linked list traversal', clue:'Each node knows its successor, not its numeric index.', brute:'Copy values into an array first.', derive:'Start at head, process the current node, then follow next until null. The invariant is that all visited nodes have already contributed.', cost:'O(n) time and O(1) extra space for a simple scan.', edges:'Empty list, one node, never dereference null.'},
  22: {pattern:'Stack', clue:'The latest unmatched item must be handled first.', brute:'Repeatedly remove matching pairs from a string.', derive:'Push openings; on closing, check that a matching opening exists at the top. This is last-in-first-out order.', cost:'O(n) time and O(n) space in the worst case.', edges:'Closing first, leftover openings, empty string.'},
  23: {pattern:'Queue', clue:'The earliest waiting item must be processed first.', brute:'Shift every array element after each removal.', derive:'Push at the back, read/pop at the front. First-in-first-out order models the process directly.', cost:'O(1) per queue operation with std::queue; O(q) total for q commands.', edges:'Pop or front on an empty queue.'},
  24: {pattern:'Tree traversal', clue:'A parent splits the remaining work into left and right subtrees.', brute:'Collect all values and sort them.', derive:'For a BST, every left value is smaller and every right value larger. Inorder traversal (left, node, right) therefore produces sorted order.', cost:'O(n) traversal time and O(h) recursion space for tree height h; an unbalanced tree can have h=n.', edges:'Empty tree, one node, skewed tree.'},
  25: {pattern:'Graph representation', clue:'The input describes connections, not a sequence.', brute:'For every neighbor query, scan all edges.', derive:'Build an adjacency list: each edge (u,v) adds v to u’s list and u to v’s for an undirected graph. A node’s degree is its list length.', cost:'O(V+E) time and space to build and scan.', edges:'Isolated vertices, no edges, self loops if allowed.'},
  26: {pattern:'BFS and DFS', clue:'You need reachability or shortest paths by number of edges.', brute:'Try all paths, which can explode exponentially.', derive:'BFS visits distance 0, then 1, then 2, so the first discovery gives shortest unweighted distance. DFS explores deeply and is useful for components or cycles. Weighted nonnegative edges require Dijkstra instead.', cost:'BFS/DFS O(V+E) time, O(V+E) storage with adjacency lists.', edges:'Disconnected graph, cycles, source alone, negative weights.'},
  27: {pattern:'Greedy intervals', clue:'A local choice might leave the most room for future work.', brute:'Try every subset of intervals.', derive:'Sort by finish time and take the next compatible interval. Exchange argument: replacing the first interval of any optimal solution with the earliest finishing one cannot reduce remaining room.', cost:'O(n log n) sorting time and O(1) extra scan space after sorting.', edges:'Touching endpoints, equal finish times, no intervals.'},
  28: {pattern:'DP state', clue:'The same small subproblem appears repeatedly.', brute:'Naive Fibonacci recursion repeats F(k): exponential work.', derive:'Define F(0)=0, F(1)=1, F(n)=F(n-1)+F(n-2). Compute each state once, bottom-up or with memoization.', cost:'O(n) time; O(n) table space or O(1) with two previous values.', edges:'n=0, n=1, integer overflow.'},
  29: {pattern:'One-dimensional DP', clue:'The count at step i depends on earlier steps.', brute:'Recursively try 1-step and 2-step moves without caching.', derive:'ways[i]=ways[i-1]+ways[i-2] because the final move came from exactly one of those states. Set ways[0]=1 for the empty path.', cost:'O(n) time and O(1) space if only two previous states are kept.', edges:'n=0, n=1, overflow.'},
  30: {pattern:'Grid DP', clue:'A cell is reached only from the top or left.', brute:'Enumerate every right/down path.', derive:'dp[r][c]=dp[r-1][c]+dp[r][c-1] for valid neighbors. Base case dp[0][0]=1. Fill rows in an order where dependencies already exist.', cost:'O(RC) time and O(RC) space, reducible to O(C).', edges:'One row, one column, blocked cells if the task adds obstacles.'},
  31: {pattern:'Kadane / running state', clue:'A contiguous subarray ending here either extends the previous one or starts now.', brute:'Try every interval and sum it: O(n²) with prefixes.', derive:'current=max(a[i], current+a[i]); best=max(best,current). current means the best nonempty subarray ending exactly at i.', cost:'O(n) time and O(1) space.', edges:'All negative values; initialize from a[0], not zero.'},
  32: {pattern:'Two pointers on text', clue:'Only alphanumeric characters matter and matching occurs from both ends.', brute:'Build a cleaned copy, reverse it, and compare.', derive:'Start left and right at opposite ends; skip ignored characters, normalize case, and compare. Move inward while the invariant holds.', cost:'O(n) time and O(1) extra space with direct pointers.', edges:'Empty string, punctuation only, mixed case.'},
  33: {pattern:'Distinct set', clue:'Only whether a value has appeared matters.', brute:'Compare each item with every earlier item.', derive:'Insert each value into a set. Duplicate insertions do not increase its size.', cost:'Average O(n) time and O(u) space with unordered_set.', edges:'n=0, every value repeated, all distinct.'},
  34: {pattern:'Euclid’s algorithm', clue:'The greatest common divisor remains unchanged after replacing (a,b) with (b,a mod b).', brute:'Try every possible divisor down from min(a,b).', derive:'Any divisor of a and b also divides a-bq = a mod b; the common divisors are unchanged. Repeat until the remainder is 0.', cost:'O(log min(a,b)) time and O(1) space iteratively.', edges:'Equal values, one value divides the other, large inputs.'},
  35: {pattern:'Disjoint set union', clue:'Many unions ask which items belong to the same component.', brute:'Run a graph search after every union.', derive:'Each component has a root. find locates it; union joins two different roots and decreases the component count. Path compression and size/rank keep trees shallow.', cost:'Amortized O(α(n)) per operation with both optimizations; α grows extremely slowly.', edges:'Repeated union, isolated nodes, zero edges.'},
  36: {pattern:'Explain and test', clue:'A complete solution includes a model, proof idea, cost, and edge cases.', brute:'Code immediately and hope the sample passes.', derive:'Restate input/output, draw a tiny case, choose a data structure, write an invariant, implement, then test counterexamples.', cost:'State time and space in terms of input size for your own project.', edges:'Empty input, malformed data, repeated values, large limits.'}
};

export const problemGuides = {
  'bank-account': {pattern:'Encapsulation', clue:'The balance must remain valid after every command.', brute:'A public variable lets any caller write an invalid value.', derive:'Make balance private. Each method checks its precondition before modifying state; failed commands leave the object unchanged.', cost:'O(1) per command; O(q) time for q commands and O(1) account space.', edges:'Zero or negative amount, exact-balance withdrawal, repeated failure.'},
  'student-record': {pattern:'Objects and constructors', clue:'Each student owns a name and three related marks.', brute:'Keep parallel arrays and carefully match indexes.', derive:'Initialize one Student object per input row. Its const average() computes a property without changing marks. Replace the best only on a strictly higher average.', cost:'O(n) time; O(1) extra space if only the best record is kept.', edges:'One student, equal averages, integer truncation.'},
  'shape-areas': {pattern:'Runtime polymorphism', clue:'Different shapes share an area() operation but use different formulas.', brute:'Scatter if/else checks for each shape throughout the program.', derive:'Put virtual area() in a base interface. Each derived class implements its formula; calls through Shape pointers dispatch to the actual shape.', cost:'O(q) total time and space for q stored shapes.', edges:'Zero dimensions, mixed shape order, virtual destructor when owning through base pointers.'},
  'kth-largest': {pattern:'Top-k min-heap', clue:'Only the k largest seen so far can affect the answer.', brute:'Sort all n values and read index n-k: O(n log n).', derive:'Keep a min-heap of at most k values. Once it grows past k, remove the smallest. The root is then the kth largest seen so far.', cost:'O(n log k) time and O(k) space.', edges:'k=1, k=n, duplicates, negatives.'},
  'trie-prefix': {pattern:'Trie', clue:'Many words share prefixes and many queries ask about those prefixes.', brute:'For every query, test all n words: O(total query lengths × n).', derive:'Each trie edge represents one character. Increment the count of every node reached while inserting a word. A prefix query follows its edges and reads the final count.', cost:'O(total inserted characters + total queried characters) time and space proportional to trie nodes.', edges:'Duplicate words, prefix longer than a word, missing edge.'},
  'course-order': {pattern:'Topological sorting', clue:'Prerequisites form directed edges, and cycles make completion impossible.', brute:'Try arbitrary orders and repeatedly check prerequisites.', derive:'Start with zero-indegree courses. Taking one removes its outgoing constraints, which may free more courses. If all n are removed, the graph is acyclic.', cost:'O(V+E) time and space using adjacency lists and a queue.', edges:'No edges, disconnected groups, self-cycle, multiple prerequisites.'},
  'weighted-shortest': {pattern:'Dijkstra', clue:'Edges have nonnegative weights, so BFS by edge count is insufficient.', brute:'Enumerate paths, or repeatedly scan all edges.', derive:'Keep tentative distances. The smallest unsettled distance can be finalized because no nonnegative detour can make it smaller. Relax each outgoing edge and ignore stale heap entries.', cost:'O((V+E) log V) time and O(V+E) space with an adjacency list and min-heap.', edges:'Zero-weight edges, unreachable nodes, parallel edges, large totals needing long long.'}
};
