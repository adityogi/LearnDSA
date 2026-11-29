export const problems = [
  {
    id: 'hello', title: 'Hello, learner', topic: 'C++ basics', difficulty: 'Start here', lesson: 1,
    prompt: 'Print Hello, learner! followed by a newline. This first task is about the shape of a C++ program.',
    input: 'No input', output: 'Hello, learner!',
    starter: '#include <iostream>\nusing namespace std;\n\nint main() {\n    // Print the greeting here\n    return 0;\n}',
    hints: ['A C++ program begins inside main().', 'Use cout followed by << to print text.', 'The exact line is cout << "Hello, learner!" << "\\n";'],
    tests: [{input:'', expected:'Hello, learner!'}]
  },
  {
    id: 'sum-two', title: 'Add two numbers', topic: 'Input and output', difficulty: 'Easy', lesson: 2,
    prompt: 'Read two integers a and b, then print their sum.', input: '4 9', output: '13',
    starter: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n    // Print the answer\n    return 0;\n}',
    hints: ['cin >> a >> b reads the numbers in order.', 'The sum is a + b.', 'Print a + b, then a newline.'],
    tests: [{input:'4 9\n',expected:'13'},{input:'-5 3\n',expected:'-2'},{input:'0 0\n',expected:'0'}]
  },
  {
    id: 'even-odd', title: 'Even or odd', topic: 'Conditions', difficulty: 'Easy', lesson: 3,
    prompt: 'Read an integer. Print EVEN if it is divisible by 2; otherwise print ODD.', input: '7', output: 'ODD',
    starter: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    // Decide what to print\n    return 0;\n}',
    hints: ['The remainder operator is %.', 'n % 2 == 0 means n is even.', 'Use if and else to choose the output.'],
    tests: [{input:'7\n',expected:'ODD'},{input:'8\n',expected:'EVEN'},{input:'0\n',expected:'EVEN'},{input:'-3\n',expected:'ODD'}]
  },
  {
    id: 'sum-n', title: 'Sum from 1 to n', topic: 'Loops', difficulty: 'Easy', lesson: 4,
    prompt: 'Read n (0 ≤ n ≤ 10000). Print 1 + 2 + … + n.', input: '5', output: '15',
    starter: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    long long sum = 0;\n    // Add every number from 1 to n\n    cout << sum << "\\n";\n}',
    hints: ['Start sum at zero.', 'A for loop can visit i = 1 through n.', 'Add i to sum on each iteration.'],
    tests: [{input:'5\n',expected:'15'},{input:'0\n',expected:'0'},{input:'1\n',expected:'1'},{input:'100\n',expected:'5050'}]
  },
  {
    id: 'max-of-two', title: 'Larger of two integers', topic: 'Functions', difficulty: 'Easy', lesson: 5,
    prompt: 'Complete maxOfTwo(int a, int b) to return the larger integer, then read a and b and print the result.', input: '-4 12', output: '12',
    starter: '#include <iostream>\nusing namespace std;\n\nint maxOfTwo(int a, int b) {\n    // Return the larger of a and b\n    return 0;\n}\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n    cout << maxOfTwo(a, b) << "\\n";\n    return 0;\n}',
    hints: ['Compare a and b with if (a > b).', 'Return a if true; otherwise return b.', 'Make sure negative values work too (e.g. -10 and -3 -> -3).'],
    tests: [{input:'-4 12\n',expected:'12'},{input:'-10 -3\n',expected:'-3'},{input:'7 7\n',expected:'7'}]
  },
  {
    id: 'sum-positives', title: 'Debug the positive sum', topic: 'Debugging', difficulty: 'Easy', lesson: 6,
    prompt: 'The starter code has bugs in calculating the sum of ONLY the positive (> 0) integers among n inputs. Find and fix the bugs.', input: '5\n4 -2 0 7 -1', output: '11',
    starter: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    int sum = 1; // Bug 1: wrong initial value\n    for (int i = 1; i < n; i++) { // Bug 2: off-by-one bound\n        int x; cin >> x;\n        if (x >= 0) sum += x; // Check condition carefully\n    }\n    cout << sum << "\\n";\n    return 0;\n}',
    hints: ['Trace on a tiny input: what should sum start at?', 'Check the loop condition: i = 1; i < n only runs n - 1 times!', 'Zero is neither positive nor negative, though adding 0 does not change the sum; negative numbers must be skipped.'],
    tests: [{input:'5\n4 -2 0 7 -1\n',expected:'11'},{input:'3\n-5 -2 -9\n',expected:'0'},{input:'1\n8\n',expected:'8'},{input:'4\n1 2 3 4\n',expected:'10'}]
  },
  {
    id: 'array-max', title: 'Largest array value', topic: 'Arrays and vectors', difficulty: 'Easy', lesson: 7,
    prompt: 'Read n, then n integers. Print the largest. 1 ≤ n ≤ 1000.', input: '5\n3 8 -2 8 1', output: '8',
    starter: '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for (int &x : a) cin >> x;\n    // Find the largest value\n    return 0;\n}',
    hints: ['Start with a[0], not 0: all numbers could be negative.', 'Compare each value to your current best.', 'When a[i] is larger, update best.'],
    tests: [{input:'5\n3 8 -2 8 1\n',expected:'8'},{input:'1\n-7\n',expected:'-7'},{input:'4\n-9 -4 -10 -5\n',expected:'-4'}]
  },
  {
    id: 'reverse-string', title: 'Reverse a word', topic: 'Strings', difficulty: 'Easy', lesson: 8,
    prompt: 'Read one word with no spaces and print it backwards.', input: 'coding', output: 'gnidoc',
    starter: '#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s; cin >> s;\n    // Print the characters in reverse order\n    return 0;\n}',
    hints: ['The last valid index is s.size() - 1.', 'A loop can count backward until index zero.', 'Be careful when the string has one character.'],
    tests: [{input:'coding\n',expected:'gnidoc'},{input:'a\n',expected:'a'},{input:'abba\n',expected:'abba'}]
  },
  {
    id: 'swap-values', title: 'Swap using references', topic: 'Memory', difficulty: 'Easy', lesson: 9,
    prompt: 'Implement swapValues(int& a, int& b) so that two integers read in main() are swapped in place and printed.', input: '12 99', output: '99 12',
    starter: '#include <iostream>\nusing namespace std;\n\nvoid swapValues(int& a, int& b) {\n    // Swap a and b in place\n}\n\nint main() {\n    int x, y;\n    cin >> x >> y;\n    swapValues(x, y);\n    cout << x << " " << y << "\\n";\n    return 0;\n}',
    hints: ['Store one value in a temporary variable int tmp = a;', 'Assign a = b, then assign b = tmp.', 'Because parameters use &, main() sees the swapped values.'],
    tests: [{input:'12 99\n',expected:'99 12'},{input:'-5 5\n',expected:'5 -5'},{input:'0 0\n',expected:'0 0'}]
  },
  {
    id: 'counter-class', title: 'Build a Counter class', topic: 'OOP', difficulty: 'Easy', lesson: 10,
    prompt: 'Complete the Counter class with add() (+1) and reset() (=0). Read n commands ("add" or "reset") and print final value.', input: '4\nadd\nadd\nreset\nadd', output: '1',
    starter: '#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Counter {\n    int value = 0;\npublic:\n    void add() { /* increment value */ }\n    void reset() { /* reset value to 0 */ }\n    int get() const { return value; }\n};\n\nint main() {\n    Counter c;\n    int n; cin >> n;\n    for (int i = 0; i < n; i++) {\n        string cmd; cin >> cmd;\n        if (cmd == "add") c.add();\n        else if (cmd == "reset") c.reset();\n    }\n    cout << c.get() << "\\n";\n    return 0;\n}',
    hints: ['Inside add(), increment value with value++;', 'Inside reset(), assign value = 0;', 'Keep value private so only methods modify it.'],
    tests: [{input:'4\nadd\nadd\nreset\nadd\n',expected:'1'},{input:'3\nadd\nadd\nadd\n',expected:'3'},{input:'2\nreset\nreset\n',expected:'0'}]
  },
  {
    id: 'sort-middle', title: 'Sort and find the middle', topic: 'STL', difficulty: 'Easy', lesson: 11,
    prompt: 'Read an odd integer n, then n integers. Use std::sort to order them and print the middle value.', input: '5\n9 1 7 3 5', output: '5',
    starter: '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for (int &x : a) cin >> x;\n    // Sort a and print the middle element\n    return 0;\n}',
    hints: ['Call sort(a.begin(), a.end());', 'For odd n, the middle zero-based index is n / 2.', 'Print a[n / 2].'],
    tests: [{input:'5\n9 1 7 3 5\n',expected:'5'},{input:'1\n42\n',expected:'42'},{input:'3\n-5 -1 -9\n',expected:'-5'}]
  },
  {
    id: 'target-exists', title: 'Find target in O(n)', topic: 'Complexity', difficulty: 'Easy', lesson: 12,
    prompt: 'Read n, then n integers, then target. Print YES if target appears in the array; otherwise print NO.', input: '5\n4 8 1 9 3\n9', output: 'YES',
    starter: '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for (int &x : a) cin >> x;\n    int target; cin >> target;\n    // Scan once in O(n) time\n    return 0;\n}',
    hints: ['Track bool found = false;', 'Loop through each element x in a: if (x == target) found = true;', 'Print (found ? "YES" : "NO").'],
    tests: [{input:'5\n4 8 1 9 3\n9\n',expected:'YES'},{input:'4\n1 2 3 4\n7\n',expected:'NO'},{input:'1\n-5\n-5\n',expected:'YES'}]
  },
  {
    id: 'min-gap', title: 'Smallest neighbor gap', topic: 'Sorting', difficulty: 'Easy', lesson: 13,
    prompt: 'Read n (n ≥ 2) and n integers. Print the smallest absolute difference between any two elements.', input: '5\n12 3 19 8 5', output: '2',
    starter: '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for (int &x : a) cin >> x;\n    // Sort first, then inspect adjacent differences\n    return 0;\n}',
    hints: ['Sort a so closest values become neighbors.', 'Initialize best = a[1] - a[0].', 'Check a[i] - a[i - 1] for all i from 1 to n - 1.'],
    tests: [{input:'5\n12 3 19 8 5\n',expected:'2'},{input:'3\n4 9 4\n',expected:'0'},{input:'2\n-5 5\n',expected:'10'}]
  },
  {
    id: 'binary-search', title: 'Find it in a sorted array', topic: 'Binary search', difficulty: 'Easy', lesson: 14,
    prompt: 'Read n, a sorted array of n integers, and target x. Print its zero-based index, or -1 if missing.', input: '5\n1 3 5 7 9\n7', output: '3',
    starter: '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    vector<int> a(n); for (int &v : a) cin >> v;\n    int x; cin >> x;\n    // Search for x\n    return 0;\n}',
    hints: ['Keep a left and right boundary.', 'Compare a[mid] with x to discard half the range.', 'Use left + (right - left) / 2 for mid.'],
    tests: [{input:'5\n1 3 5 7 9\n7\n',expected:'3'},{input:'5\n1 3 5 7 9\n2\n',expected:'-1'},{input:'1\n4\n4\n',expected:'0'}]
  },
  {
    id: 'frequency', title: 'Most frequent value', topic: 'Hash maps', difficulty: 'Easy', lesson: 15,
    prompt: 'Read n and n integers. Print the highest frequency. If every value is unique, print 1.', input: '6\n2 3 2 4 3 2', output: '3',
    starter: '#include <iostream>\n#include <unordered_map>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    unordered_map<int,int> count;\n    // Count values and find the highest count\n    return 0;\n}',
    hints: ['An unordered_map can store a count for each number.', 'Increment count[x] when x appears.', 'Update the largest count after each increment.'],
    tests: [{input:'6\n2 3 2 4 3 2\n',expected:'3'},{input:'4\n1 2 3 4\n',expected:'1'},{input:'5\n-1 -1 -1 -1 -1\n',expected:'5'}]
  },
  {
    id: 'prefix-query', title: 'Range sum queries', topic: 'Prefix sums', difficulty: 'Medium', lesson: 16,
    prompt: 'Read n, then n integers, then q queries l r (zero-based, inclusive). Print each range sum on its own line.', input: '5\n2 4 1 3 6\n2\n1 3\n0 4', output: '8\n16',
    starter: '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    vector<long long> a(n); for (auto &x : a) cin >> x;\n    int q; cin >> q;\n    // Build prefix sums, then answer q queries\n    return 0;\n}',
    hints: ['Let prefix[i+1] be the sum of the first i+1 values.', 'A range l..r equals prefix[r+1] - prefix[l].', 'Use long long for sums.'],
    tests: [{input:'5\n2 4 1 3 6\n2\n1 3\n0 4\n',expected:'8\n16'},{input:'1\n-7\n1\n0 0\n',expected:'-7'}]
  },
  {
    id: 'pair-sum', title: 'Pair with target sum', topic: 'Two pointers', difficulty: 'Medium', lesson: 17,
    prompt: 'Read n, a sorted array, then target. Print YES if two distinct positions sum to target; otherwise NO.', input: '5\n1 2 4 7 11\n9', output: 'YES',
    starter: '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    vector<int> a(n); for (int &x : a) cin >> x;\n    int target; cin >> target;\n    // Move two pointers toward each other\n    return 0;\n}',
    hints: ['Start at both ends of the sorted array.', 'If the sum is too small, move left; if too large, move right.', 'Stop before both pointers meet.'],
    tests: [{input:'5\n1 2 4 7 11\n9\n',expected:'YES'},{input:'4\n1 2 3 8\n14\n',expected:'NO'},{input:'2\n4 4\n8\n',expected:'YES'}]
  },
  {
    id: 'max-window', title: 'Max k-window sum', topic: 'Sliding window', difficulty: 'Medium', lesson: 18,
    prompt: 'Read n, k (1 ≤ k ≤ n), and n integers. Print the maximum sum of any k consecutive integers.', input: '5 3\n2 1 5 1 3', output: '9',
    starter: '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n, k; cin >> n >> k;\n    vector<long long> a(n);\n    for (auto &x : a) cin >> x;\n    // Compute first window of size k, then slide\n    return 0;\n}',
    hints: ['Sum indices 0 through k - 1 first and set best = sum.', 'For i from k to n - 1, do sum += a[i] - a[i - k].', 'Update best = max(best, sum) at each slide.'],
    tests: [{input:'5 3\n2 1 5 1 3\n',expected:'9'},{input:'4 2\n-5 -1 -3 -2\n',expected:'-4'},{input:'3 3\n4 6 2\n',expected:'12'}]
  },
  {
    id: 'factorial', title: 'Recursive factorial', topic: 'Recursion', difficulty: 'Easy', lesson: 19,
    prompt: 'Read n (0 ≤ n ≤ 20). Write a recursive function factorial(int n) returning long long and print n!.', input: '5', output: '120',
    starter: '#include <iostream>\nusing namespace std;\n\nlong long factorial(int n) {\n    // Base case and recursive call\n    return 1;\n}\n\nint main() {\n    int n; cin >> n;\n    cout << factorial(n) << "\\n";\n    return 0;\n}',
    hints: ['Base case: if (n <= 1) return 1;', 'Recursive step: return (long long)n * factorial(n - 1);', 'Use long long so values up to 20! fit without overflow.'],
    tests: [{input:'5\n',expected:'120'},{input:'0\n',expected:'1'},{input:'12\n',expected:'479001600'}]
  },
  {
    id: 'subset-sum-count', title: 'Count target subsets', topic: 'Backtracking', difficulty: 'Medium', lesson: 20,
    prompt: 'Read n (1 ≤ n ≤ 15), target, and n integers. Use backtracking to count how many subsets sum to target.', input: '4 5\n1 2 3 4', output: '2',
    starter: '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint n, target, ways = 0;\nvector<int> a;\n\nvoid explore(int i, int sum) {\n    // Base case at i == n, plus include / exclude branches\n}\n\nint main() {\n    cin >> n >> target;\n    a.resize(n);\n    for (int &x : a) cin >> x;\n    explore(0, 0);\n    cout << ways << "\\n";\n    return 0;\n}',
    hints: ['When i == n, increment ways if sum == target and return.', 'Branch 1 (skip): explore(i + 1, sum).', 'Branch 2 (pick): explore(i + 1, sum + a[i]).'],
    tests: [{input:'4 5\n1 2 3 4\n',expected:'2'},{input:'3 0\n1 2 3\n',expected:'1'},{input:'3 3\n1 1 2\n',expected:'2'}]
  },
  {
    id: 'linked-sum', title: 'Sum a linked list', topic: 'Linked lists', difficulty: 'Easy', lesson: 21,
    prompt: 'Read n and n integers. Build a singly linked list of Nodes in order and traverse it via pointers to print the sum.', input: '4\n5 10 -3 8', output: '20',
    starter: '#include <iostream>\nusing namespace std;\n\nstruct Node {\n    int value;\n    Node* next;\n};\n\nint main() {\n    int n; cin >> n;\n    Node* head = nullptr;\n    Node* tail = nullptr;\n    for (int i = 0; i < n; i++) {\n        int v; cin >> v;\n        Node* node = new Node{v, nullptr};\n        if (!head) head = tail = node;\n        else { tail->next = node; tail = node; }\n    }\n    // Walk from head with a pointer to compute the sum\n    return 0;\n}',
    hints: ['Initialize long long sum = 0; and Node* cur = head;', 'Loop while (cur != nullptr) { sum += cur->value; cur = cur->next; }', 'Print sum at the end.'],
    tests: [{input:'4\n5 10 -3 8\n',expected:'20'},{input:'0\n',expected:'0'},{input:'1\n-42\n',expected:'-42'}]
  },
  {
    id: 'balanced', title: 'Balanced brackets', topic: 'Stacks', difficulty: 'Medium', lesson: 22,
    prompt: 'Read one string containing only ( and ). Print YES if every opening bracket has a matching closing bracket.', input: '(())()', output: 'YES',
    starter: '#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s; cin >> s;\n    // Track unmatched opening brackets\n    return 0;\n}',
    hints: ['A counter or stack<char> works cleanly.', 'Never pop when empty (nor let depth go negative).', 'The stack must be empty at the end.'],
    tests: [{input:'(())()\n',expected:'YES'},{input:'(()\n',expected:'NO'},{input:')()\n',expected:'NO'},{input:'()()\n',expected:'YES'}]
  },
  {
    id: 'ticket-queue', title: 'Ticket queue simulator', topic: 'Queues', difficulty: 'Easy', lesson: 23,
    prompt: 'Read q queries: "push x" adds x to back, "pop" removes front (if non-empty), "front" prints front element or EMPTY.', input: '5\npush 4\npush 9\nfront\npop\nfront', output: '4\n9',
    starter: '#include <iostream>\n#include <queue>\n#include <string>\nusing namespace std;\n\nint main() {\n    int q; cin >> q;\n    queue<int> line;\n    while (q--) {\n        string op; cin >> op;\n        // Handle push, pop, and front\n    }\n    return 0;\n}',
    hints: ['If op == "push", read int x and call line.push(x).', 'If op == "pop" and !line.empty(), call line.pop().', 'If op == "front", print line.front() or "EMPTY".'],
    tests: [{input:'5\npush 4\npush 9\nfront\npop\nfront\n',expected:'4\n9'},{input:'3\npop\nfront\npush 7\n',expected:'EMPTY'},{input:'4\npush 1\npop\nfront\n',expected:'EMPTY'}]
  },
  {
    id: 'bst-inorder', title: 'Inorder BST traversal', topic: 'Trees', difficulty: 'Medium', lesson: 24,
    prompt: 'Read n and insert n distinct integers into a Binary Search Tree in input order. Print its inorder traversal space-separated.', input: '5\n5 2 8 1 3', output: '1 2 3 5 8',
    starter: '#include <iostream>\nusing namespace std;\n\nstruct Node {\n    int val;\n    Node* left = nullptr;\n    Node* right = nullptr;\n    Node(int v) : val(v) {}\n};\n\nNode* insert(Node* root, int v) {\n    if (!root) return new Node(v);\n    if (v < root->val) root->left = insert(root->left, v);\n    else root->right = insert(root->right, v);\n    return root;\n}\n\nvoid inorder(Node* root) {\n    // Traverse left, print val, traverse right\n}\n\nint main() {\n    int n; cin >> n;\n    Node* root = nullptr;\n    for (int i = 0; i < n; i++) { int x; cin >> x; root = insert(root, x); }\n    inorder(root);\n    cout << "\\n";\n    return 0;\n}',
    hints: ['Base case: if (!root) return;', 'Recurse inorder(root->left);', 'Print root->val << " ", then recurse inorder(root->right);'],
    tests: [{input:'5\n5 2 8 1 3\n',expected:'1 2 3 5 8'},{input:'1\n42\n',expected:'42'},{input:'4\n10 5 15 12\n',expected:'5 10 12 15'}]
  },
  {
    id: 'node-degrees', title: 'Adjacency list degrees', topic: 'Graphs', difficulty: 'Easy', lesson: 25,
    prompt: 'Read n nodes (0..n-1) and m undirected edges (u v). Build an adjacency list and print the degree of each node on one line.', input: '4 3\n0 1\n0 2\n2 3', output: '2 1 2 1',
    starter: '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n, m; cin >> n >> m;\n    vector<vector<int>> adj(n);\n    // Read m edges and print adj[i].size() for each node\n    return 0;\n}',
    hints: ['For each edge u v, do adj[u].push_back(v); and adj[v].push_back(u);.', 'Loop i from 0 to n - 1 and print adj[i].size().', 'Separate printed degrees with spaces.'],
    tests: [{input:'4 3\n0 1\n0 2\n2 3\n',expected:'2 1 2 1'},{input:'3 0\n',expected:'0 0 0'},{input:'2 1\n0 1\n',expected:'1 1'}]
  },
  {
    id: 'bfs-distance', title: 'Shortest edges with BFS', topic: 'Graph traversal', difficulty: 'Medium', lesson: 26,
    prompt: 'Read n nodes (0..n-1) and m undirected edges. Print the shortest edge distance from node 0 to each node (or -1 if unreachable).', input: '5 4\n0 1\n0 2\n1 3\n3 4', output: '0 1 1 2 3',
    starter: '#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std;\n\nint main() {\n    int n, m; cin >> n >> m;\n    vector<vector<int>> adj(n);\n    for (int i = 0; i < m; i++) { int u, v; cin >> u >> v; adj[u].push_back(v); adj[v].push_back(u); }\n    vector<int> dist(n, -1);\n    // Run BFS starting from node 0\n    return 0;\n}',
    hints: ['Set dist[0] = 0 and push 0 into queue<int> q.', 'When exploring neighbor v of u, if (dist[v] == -1), set dist[v] = dist[u] + 1 and push v.', 'Print dist[0] .. dist[n - 1] separated by spaces.'],
    tests: [{input:'5 4\n0 1\n0 2\n1 3\n3 4\n',expected:'0 1 1 2 3'},{input:'4 1\n0 2\n',expected:'0 -1 1 -1'},{input:'1 0\n',expected:'0'}]
  },
  {
    id: 'activity-select', title: 'Non-overlapping intervals', topic: 'Greedy', difficulty: 'Medium', lesson: 27,
    prompt: 'Read n intervals [start, end]. Print the maximum number of non-overlapping intervals (touching endpoints allowed: next.start ≥ prev.end).', input: '4\n1 4\n3 5\n0 6\n5 7', output: '2',
    starter: '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    vector<pair<int,int>> iv(n);\n    for (auto &[s, e] : iv) cin >> s >> e;\n    // Sort by end time and pick greedily\n    return 0;\n}',
    hints: ['Sort intervals by end time ascending (`a.second < b.second`).', 'Track count = 0 and lastEnd = -2000000000 (or first interval).', 'Whenever s >= lastEnd, increment count and set lastEnd = e.'],
    tests: [{input:'4\n1 4\n3 5\n0 6\n5 7\n',expected:'2'},{input:'3\n1 2\n2 3\n3 4\n',expected:'3'},{input:'3\n1 10\n2 3\n4 5\n',expected:'2'}]
  },
  {
    id: 'fib-dp', title: 'Fibonacci with DP', topic: 'Dynamic programming', difficulty: 'Easy', lesson: 28,
    prompt: 'Read n (0 ≤ n ≤ 45). Compute F(n) using DP where F(0) = 0, F(1) = 1, and F(n) = F(n-1) + F(n-2).', input: '7', output: '13',
    starter: '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    // Handle n == 0, n == 1, and build upward\n    return 0;\n}',
    hints: ['If n <= 1, print n and return.', 'Otherwise build dp[0..n] or keep two variables a = 0, b = 1.', 'Use long long to stay overflow-safe.'],
    tests: [{input:'7\n',expected:'13'},{input:'0\n',expected:'0'},{input:'1\n',expected:'1'},{input:'40\n',expected:'102334155'}]
  },
  {
    id: 'stairs', title: 'Count stair ways', topic: 'Dynamic programming', difficulty: 'Medium', lesson: 29,
    prompt: 'You can climb 1 or 2 steps at a time. Read n (0 ≤ n ≤ 45). Print the number of ways to reach step n.', input: '4', output: '5',
    starter: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    // Count ways using earlier answers\n    return 0;\n}',
    hints: ['Ways(n) = Ways(n-1) + Ways(n-2).', 'There is one way to stand at step zero.', 'Keep just the last two answers for O(1) space.'],
    tests: [{input:'4\n',expected:'5'},{input:'0\n',expected:'1'},{input:'1\n',expected:'1'},{input:'10\n',expected:'89'}]
  },
  {
    id: 'grid-paths', title: 'Paths in an R×C grid', topic: 'Dynamic programming', difficulty: 'Medium', lesson: 30,
    prompt: 'Read R and C (1 ≤ R, C ≤ 20). Moving only right or down from (0,0), print the number of unique paths to (R-1, C-1).', input: '3 3', output: '6',
    starter: '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int R, C; cin >> R >> C;\n    vector<vector<long long>> dp(R, vector<long long>(C, 0));\n    // Set base cases and fill table\n    return 0;\n}',
    hints: ['Set dp[0][0] = 1.', 'For each cell (r, c), add dp[r-1][c] (if r > 0) and dp[r][c-1] (if c > 0).', 'Print dp[R-1][C-1].'],
    tests: [{input:'3 3\n',expected:'6'},{input:'1 5\n',expected:'1'},{input:'4 4\n',expected:'20'}]
  },
  {
    id: 'max-subarray', title: 'Maximum subarray sum', topic: 'Interview patterns', difficulty: 'Medium', lesson: 31,
    prompt: 'Read n (1 ≤ n ≤ 100000) and n integers (can be negative). Print the largest sum of any non-empty contiguous subarray.', input: '9\n-2 1 -3 4 -1 2 1 -5 4', output: '6',
    starter: '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    vector<long long> a(n);\n    for (auto &x : a) cin >> x;\n    // Kadane algorithm: extend current sum or restart at a[i]\n    return 0;\n}',
    hints: ['Initialize cur = a[0] and best = a[0] (not 0, in case all values are negative!).', 'For i from 1 to n - 1: cur = max(a[i], cur + a[i]); best = max(best, cur);', 'Print best.'],
    tests: [{input:'9\n-2 1 -3 4 -1 2 1 -5 4\n',expected:'6'},{input:'3\n-5 -2 -9\n',expected:'-2'},{input:'1\n7\n',expected:'7'}]
  },
  {
    id: 'valid-palindrome', title: 'Alphanumeric palindrome', topic: 'Mock interview', difficulty: 'Easy', lesson: 32,
    prompt: 'Read an entire line of text. Considering only alphanumeric characters (case-insensitive), print YES if it reads the same forwards and backwards, else NO.', input: 'A man, a plan, a canal: Panama', output: 'YES',
    starter: '#include <iostream>\n#include <string>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    string s;\n    getline(cin, s);\n    // Filter or use two pointers skipping non-alnum characters\n    return 0;\n}',
    hints: ['Use isalnum((unsigned char)c) and tolower((unsigned char)c).', 'Compare with two pointers l = 0, r = clean.size() - 1.', 'Empty alphanumeric input is considered a palindrome (YES).'],
    tests: [{input:'A man, a plan, a canal: Panama\n',expected:'YES'},{input:'race a car\n',expected:'NO'},{input:' \n',expected:'YES'}]
  },
  {
    id: 'distinct-count', title: 'Count distinct values', topic: 'Contests', difficulty: 'Easy', lesson: 33,
    prompt: 'Read n (0 ≤ n ≤ 100000) and n integers. Print how many distinct values appear.', input: '6\n5 2 5 9 2 5', output: '3',
    starter: '#include <iostream>\n#include <unordered_set>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    unordered_set<int> seen;\n    // Read n integers into seen and print seen.size()\n    return 0;\n}',
    hints: ['Insert each x into unordered_set<int> (or sort and count transitions).', 'Print seen.size().', 'Make sure n = 0 prints 0 cleanly.'],
    tests: [{input:'6\n5 2 5 9 2 5\n',expected:'3'},{input:'0\n',expected:'0'},{input:'4\n7 7 7 7\n',expected:'1'}]
  },
  {
    id: 'gcd-pair', title: 'Euclid GCD', topic: 'Advanced contests', difficulty: 'Easy', lesson: 34,
    prompt: 'Read two positive integers a and b (1 ≤ a, b ≤ 10^12). Print their greatest common divisor.', input: '18 12', output: '6',
    starter: '#include <iostream>\nusing namespace std;\n\nlong long myGcd(long long a, long long b) {\n    // Euclid algorithm using %\n    return a;\n}\n\nint main() {\n    long long a, b; cin >> a >> b;\n    cout << myGcd(a, b) << "\\n";\n    return 0;\n}',
    hints: ['While b != 0: long long t = a % b; a = b; b = t;', 'Return a when b reaches 0.', 'Use long long for 10^12 inputs.'],
    tests: [{input:'18 12\n',expected:'6'},{input:'17 5\n',expected:'1'},{input:'1000000000000 500000000000\n',expected:'500000000000'}]
  },
  {
    id: 'connected-groups', title: 'DSU connected components', topic: 'Advanced contests', difficulty: 'Medium', lesson: 35,
    prompt: 'Read n nodes (0..n-1) and m union operations (u v). After all unions, print the number of connected components.', input: '5 3\n0 1\n1 2\n3 4', output: '2',
    starter: '#include <iostream>\n#include <vector>\n#include <numeric>\nusing namespace std;\n\nstruct DSU {\n    vector<int> parent;\n    int components;\n    DSU(int n) : parent(n), components(n) { iota(parent.begin(), parent.end(), 0); }\n    int find(int x) {\n        return parent[x] == x ? x : parent[x] = find(parent[x]);\n    }\n    void unite(int a, int b) {\n        // Merge roots and decrement components when distinct\n    }\n};\n\nint main() {\n    int n, m; cin >> n >> m;\n    DSU dsu(n);\n    for (int i = 0; i < m; i++) { int u, v; cin >> u >> v; dsu.unite(u, v); }\n    cout << dsu.components << "\\n";\n    return 0;\n}',
    hints: ['Find roots ra = find(a), rb = find(b).', 'If ra != rb, set parent[rb] = ra and decrement components.', 'Print dsu.components.'],
    tests: [{input:'5 3\n0 1\n1 2\n3 4\n',expected:'2'},{input:'4 3\n0 1\n1 2\n0 2\n',expected:'2'},{input:'3 0\n',expected:'3'}]
  },
  {
    id: 'score-summary', title: 'Capstone progress tracker', topic: 'Capstone', difficulty: 'Easy', lesson: 36,
    prompt: 'Read n, followed by n lines of "<taskName> <passed(0|1)>". Print "<passedCount>/<n>" on line 1, and the first task with passed=0 (or "ALL DONE") on line 2.', input: '3\nhello 1\nsum-two 0\neven-odd 0', output: '1/3\nsum-two',
    starter: '#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    int passedCount = 0;\n    string firstTodo = "ALL DONE";\n    // Read each task name and status\n    cout << passedCount << "/" << n << "\\n" << firstTodo << "\\n";\n    return 0;\n}',
    hints: ['Read string name; int ok; inside the loop.', 'If ok == 1 increment passedCount.', 'If ok == 0 and firstTodo == "ALL DONE", update firstTodo = name.'],
    tests: [{input:'3\nhello 1\nsum-two 0\neven-odd 0\n',expected:'1/3\nsum-two'},{input:'2\na 1\nb 1\n',expected:'2/2\nALL DONE'}]
  },
  {
    id: 'bank-account', title: 'Bank account invariant', topic: 'OOP', difficulty: 'Easy', lesson: 10,
    prompt: 'Read an opening balance and q commands: deposit x, withdraw x, or balance. Implement an Account class with private balance. Reject non-positive amounts and withdrawals larger than the balance. Print YES/NO for each deposit or withdrawal and the balance for each balance command.',
    input: '50 4\ndeposit 20\nwithdraw 80\nwithdraw 30\nbalance', output: 'YES\nNO\nYES\n40',
    starter: '#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Account {\n    long long balance_;\npublic:\n    explicit Account(long long opening) : balance_(opening) {}\n    bool deposit(long long amount) { /* keep balance valid */ return false; }\n    bool withdraw(long long amount) { /* keep balance valid */ return false; }\n    long long balance() const { return balance_; }\n};\n\nint main() {\n    long long opening; int q; cin >> opening >> q;\n    Account account(opening);\n    while (q--) {\n        string command; cin >> command;\n        // Process and print each command\n    }\n}',
    hints: ['Only Account methods can change its private balance_.', 'deposit accepts amount > 0; withdraw accepts 0 < amount <= balance_.', 'Print booleans as YES or NO. balance() is const because it only reads state.'],
    tests: [{input:'50 4\ndeposit 20\nwithdraw 80\nwithdraw 30\nbalance\n',expected:'YES\nNO\nYES\n40'},{input:'0 4\ndeposit 0\ndeposit 5\nwithdraw -2\nbalance\n',expected:'NO\nYES\nNO\n5'},{input:'10 3\nwithdraw 10\nwithdraw 1\nbalance\n',expected:'YES\nNO\n0'}]
  },
  {
    id: 'student-record', title: 'Student objects and constructors', topic: 'OOP', difficulty: 'Easy', lesson: 10,
    prompt: 'Read n students, each as name and three integer marks. Implement a Student class with private fields, a constructor, and a const average() method. Print the name and integer average (floor division) of the student with the highest average; on a tie keep the first.',
    input: '3\nAsha 70 80 90\nRavi 90 90 90\nMina 90 90 90', output: 'Ravi 90',
    starter: '#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\n\nclass Student {\n    string name_;\n    int a_, b_, c_;\npublic:\n    Student(string name, int a, int b, int c) : name_(name), a_(a), b_(b), c_(c) {}\n    int average() const { /* return integer average */ return 0; }\n    string name() const { return name_; }\n};\n\nint main() {\n    int n; cin >> n;\n    // Read students and keep the first highest average\n}',
    hints: ['The constructor initializes all fields; average() should not change them.', 'Use (a_ + b_ + c_) / 3 for an integer average.', 'Update the best student only when current average is strictly greater.'],
    tests: [{input:'3\nAsha 70 80 90\nRavi 90 90 90\nMina 90 90 90\n',expected:'Ravi 90'},{input:'1\nJo 1 2 3\n',expected:'Jo 2'},{input:'2\nFirst 5 5 5\nSecond 4 5 6\n',expected:'First 5'}]
  },
  {
    id: 'shape-areas', title: 'Virtual area dispatch', topic: 'OOP', difficulty: 'Medium', lesson: 10,
    prompt: 'Read q shapes. S side means square; R width height means rectangle. Create an abstract Shape base class with virtual area() const, then derived Square and Rectangle classes. Store each as a Shape pointer and print its integer area in input order.',
    input: '3\nS 4\nR 2 5\nS 1', output: '16\n10\n1',
    starter: '#include <iostream>\n#include <memory>\n#include <vector>\nusing namespace std;\n\nclass Shape {\npublic:\n    virtual ~Shape() = default;\n    virtual int area() const = 0;\n};\n// Define Square and Rectangle with override.\n\nint main() {\n    int q; cin >> q;\n    vector<unique_ptr<Shape>> shapes;\n    // Read shapes, then call area() through the base interface\n}',
    hints: ['A pure virtual method = 0 makes Shape abstract.', 'Each derived class stores its own dimensions and overrides area() const.', 'Use make_unique<Square>(side) or make_unique<Rectangle>(width,height); virtual dispatch selects the right method.'],
    tests: [{input:'3\nS 4\nR 2 5\nS 1\n',expected:'16\n10\n1'},{input:'2\nR 0 10\nS 7\n',expected:'0\n49'},{input:'1\nR 3 8\n',expected:'24'}]
  },
  {
    id: 'kth-largest', title: 'Kth largest with a heap', topic: 'Heaps', difficulty: 'Medium', lesson: 24,
    prompt: 'Read n, k (1 <= k <= n), and n integers. Print the kth largest value, counting duplicates as separate positions. Keep a min-heap of the k largest values seen so far.',
    input: '6 2\n3 2 1 5 6 4', output: '5',
    starter: '#include <iostream>\n#include <queue>\n#include <vector>\n#include <functional>\nusing namespace std;\nint main() {\n    int n, k; cin >> n >> k;\n    priority_queue<int, vector<int>, greater<int>> smallestOfTopK;\n    // Keep only k values in the heap\n}',
    hints: ['Push each value, then pop when the heap grows beyond k.', 'The heap top is the smallest among the k largest seen so far.', 'Time O(n log k), space O(k).'],
    tests: [{input:'6 2\n3 2 1 5 6 4\n',expected:'5'},{input:'4 3\n2 2 9 1\n',expected:'2'},{input:'1 1\n-7\n',expected:'-7'}]
  },
  {
    id: 'trie-prefix', title: 'Count words by prefix', topic: 'Tries', difficulty: 'Medium', lesson: 25,
    prompt: 'Read n lowercase words and q lowercase prefixes. For each prefix print how many inserted words begin with it. Duplicate words count multiple times. Implement a trie and increment a count at each traversed node.',
    input: '4 3\ncar\ncat\ndog\ncar\nca\ncar\ndo', output: '3\n2\n1',
    starter: '#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\nstruct Node { int next[26]; int count = 0; Node() { for (int &x : next) x = -1; } };\nint main() {\n    int n, q; cin >> n >> q;\n    vector<Node> trie(1);\n    // Insert each word, then answer prefix counts\n}',
    hints: ['Start at root index 0. Create a child when next[c - a] is -1.', 'Increment the reached node count for each character in each inserted word.', 'A missing child means the prefix count is 0. Cost is O(total characters).'],
    tests: [{input:'4 3\ncar\ncat\ndog\ncar\nca\ncar\ndo\n',expected:'3\n2\n1'},{input:'2 3\na\nab\na\nab\nb\n',expected:'2\n1\n0'},{input:'1 1\nhello\nhelloworld\n',expected:'0'}]
  },
  {
    id: 'course-order', title: 'Can courses be completed?', topic: 'Topological sort', difficulty: 'Medium', lesson: 26,
    prompt: 'Read n courses and m directed prerequisites u v (u must be completed before v). Print YES if all courses can be completed, otherwise NO. Use Kahn’s topological sorting algorithm.',
    input: '3 2\n0 1\n1 2', output: 'YES',
    starter: '#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std;\nint main() {\n    int n, m; cin >> n >> m;\n    vector<vector<int>> graph(n);\n    vector<int> indegree(n, 0);\n    // Build edges, enqueue zero-indegree nodes, count removals\n}',
    hints: ['An edge u -> v increments indegree[v].', 'Remove every zero-indegree node and decrement the indegree of its outgoing neighbors.', 'If removedCount == n, no directed cycle prevents completion. O(V+E).'],
    tests: [{input:'3 2\n0 1\n1 2\n',expected:'YES'},{input:'2 2\n0 1\n1 0\n',expected:'NO'},{input:'4 1\n2 3\n',expected:'YES'}]
  },
  {
    id: 'weighted-shortest', title: 'Shortest paths with Dijkstra', topic: 'Shortest paths', difficulty: 'Medium', lesson: 26,
    prompt: 'Read n nodes, m undirected weighted edges u v w (w >= 0), then source s. Print shortest distances from s to all nodes, using -1 for unreachable nodes. Use Dijkstra with a min-priority queue.',
    input: '4 4\n0 1 5\n0 2 1\n2 1 2\n1 3 4\n0', output: '0 3 1 7',
    starter: '#include <iostream>\n#include <vector>\n#include <queue>\n#include <limits>\nusing namespace std;\nint main() {\n    int n, m; cin >> n >> m;\n    vector<vector<pair<int,int>>> graph(n);\n    // Read edges; read source; use long long distances\n}',
    hints: ['Store both directions for every undirected edge.', 'Pop the smallest tentative distance. Ignore stale queue entries.', 'Relax edge (u,v,w) when dist[u]+w < dist[v]. O((V+E) log V).'],
    tests: [{input:'4 4\n0 1 5\n0 2 1\n2 1 2\n1 3 4\n0\n',expected:'0 3 1 7'},{input:'3 1\n0 1 4\n2\n',expected:'-1 -1 0'},{input:'3 3\n0 1 0\n1 2 3\n0 2 7\n0\n',expected:'0 0 3'}]
  }
];

export const problemById = new Map(problems.map(problem => [problem.id, problem]));
export const problemByLesson = new Map(problems.map(problem => [problem.lesson, problem]));
export const solutionFileName = problem => `${String(problem.lesson).padStart(2, '0')}-${problem.id}.cpp`;
export const publicProblem = ({ tests, ...rest }) => ({ ...rest, testCount: tests.length, fileName: solutionFileName(rest) });
