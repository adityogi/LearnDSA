# C++17 Beginner Quick-Reference Guide

Keep this cheat sheet open while working through [`learning-path/`](learning-path/README.md) (`001`–`143`).

---

## 1. Compiling & Running (macOS / Linux / Windows)

```sh
# Standard safe beginner compile command (writes binary to /tmp so folders stay clean)
clang++ -std=c++17 -Wall -Wextra "001 Hello World.cpp" -o /tmp/prog && /tmp/prog

# With memory & bounds checking (great when debugging arrays, pointers, or crashes!)
clang++ -std=c++17 -Wall -Wextra -fsanitize=address,undefined -g file.cpp -o /tmp/prog && /tmp/prog
```
On Windows with MinGW-w64, replace `clang++` with `g++` and `/tmp/prog` with `prog.exe`.

---

## 2. Minimal Program Anatomy

```cpp
#include <iostream>   // Console I/O (std::cout, std::cin)
#include <string>     // std::string

int main() {          // Every C++ program starts here
    std::string name;
    std::cout << "Your name: ";
    std::getline(std::cin, name);
    std::cout << "Hello, " << name << "!\n";
    return 0;         // 0 = exited cleanly
}
```

---

## 3. Core Types & Initialization

Always initialize variables when declaring them!

```cpp
int count = 0;               // Whole numbers (up to ~2e9)
long long big = 10000000000LL; // Large integers (up to ~9e18) — use for DSA sums/products!
double price = 19.95;        // Decimal numbers (prefer double over float)
char grade = 'A';            // Single character (single quotes)
bool passed = true;          // true or false
std::string word = "hello";  // Text (double quotes)
const double PI = 3.14159;   // Cannot be reassigned
```

---

## 4. Input Gotchas (`std::cin` vs `std::getline`)

- `std::cin >> x;` skips leading whitespace and stops at spaces or newlines.
- If you read a number with `std::cin >> n;` and then call `std::getline(std::cin, line);`, the leftover `'\n'` makes `getline` read an empty line! Fix it with `std::getline(std::cin >> std::ws, line);` (see [`008 Reading Full Lines With Getline.cpp`](examples/008%20Reading%20Full%20Lines%20With%20Getline.cpp)).

---

## 5. Decisions & Loops

```cpp
if (score >= 90) {
    std::cout << "A\n";
} else if (score >= 40) {
    std::cout << "Pass\n";
} else {
    std::cout << "Retry\n";
}

for (int i = 0; i < n; i++) { /* 0, 1, ..., n-1 */ }
for (int x : nums)          { /* read each item in vector */ }
for (int& x : nums)         { /* modify each item in vector */ }
```

---

## 6. Functions & References (Avoid Accidental Copies!)

```cpp
// Pass small types (int, double, char) by value:
int add(int a, int b) { return a + b; }

// Pass large containers (vector, string) by const reference (fast + safe):
int sumAll(const std::vector<int>& arr) {
    int total = 0;
    for (int x : arr) total += x;
    return total;
}

// Pass by non-const reference (&) when the function should modify the caller's variable:
void swapInts(int& a, int& b) {
    int tmp = a; a = b; b = tmp;
}
```

---

## 7. Essential Modern STL Patterns (Stage 8 & DSA)

```cpp
#include <algorithm>
#include <map>
#include <unordered_map>
#include <vector>

std::vector<int> v = {5, 1, 4, 2};
v.push_back(3);                        // Append element
std::sort(v.begin(), v.end());         // Sort ascending: {1, 2, 3, 4, 5}
std::sort(v.rbegin(), v.rend());       // Sort descending

std::unordered_map<std::string, int> freq;
freq["apple"]++;                       // Frequency count in O(1) average
if (freq.find("apple") != freq.end()) { /* exists without inserting default */ }
```

---

## 8. Common C++ Pitfalls Checklist

- Did you write `=` instead of `==` inside `if (...)`?
- Did you divide two `int`s (`7 / 2 == 3`) when you wanted `static_cast<double>(7) / 2` (`3.5`)?
- Are all vector indices strictly between `0` and `static_cast<int>(v.size()) - 1`?
- If writing DSA code on macOS, use standard headers (`<iostream>`, `<vector>`, `<algorithm>`) rather than `#include <bits/stdc++.h>`.
- Need more help? Read [How to Study & Debug](../guides/04-how-to-study-and-debug.md).
