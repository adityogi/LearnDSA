# Beginner learning plan

This is a learning site for someone who has never coded. Coding Club material is a reference shelf, not the course identity or a required path. The first screen should answer one question: **what should I do next?**

## The path

| Stage | What to learn | Practice | Ready to move on when… |
| --- | --- | --- | --- |
| **1. C++ from zero** (weeks 1–2) | What programs, compilers, variables, input, conditions, loops, functions, and errors are | One tiny program after each idea; short MCQ checks | You can write and debug a small input-to-output program without copying it |
| **2. C++ toolkit** (weeks 3–4) | Vectors, strings, references, simple classes, STL, and Big-O | Small coding tasks and a general first-year C++ mock | You can explain a vector scan, write a function, and test edge cases |
| **3. DSA foundations** (weeks 5–8) | Sorting, binary search, hash maps, prefix sums, two pointers, recursion, stacks, queues, trees | Start with the site's graded tasks, then a few easy LeetCode problems | You can describe brute force, choose a basic structure, and explain the runtime |
| **4. Interview patterns** (weeks 9–11) | Graph traversal, greedy reasoning, DP, mixed practice, speaking through solutions | Selected easy and medium problems from NeetCode 250, then LeetCode 75 | You can solve an unfamiliar easy problem independently and make progress on a medium |
| **5. Contest preview** (week 12) | Number theory, DSU/range ideas, capstone | Timed set and a small documented project | You know which advanced topic to revisit next |

Each normal session is about 25 minutes: 7 minutes understand, 6 minutes trace an example, 9 minutes write code, 3 minutes check recall. The site should show the next lesson and its one practice task; the full roadmap stays one click away. Progress has separate measures for C++ lessons, MCQs, coding tasks, and mocks. DSA progress is separate so it does not dilute the C++ percentage.

## First outside problems

After **C++ lesson 10**, try [LeetCode Easy #2235 Add Two Integers](https://leetcode.com/problems/add-two-integers/). By then you have covered functions, vectors, strings, and classes, so the C++ `class Solution` wrapper is familiar. Follow with [Running Sum of 1d Array](https://leetcode.com/problems/running-sum-of-1d-array/) and [Fizz Buzz](https://leetcode.com/problems/fizz-buzz/). Finish all **12 C++ foundation lessons** before starting the DSA course at lesson 13. The new `/dsa.html` page explains the platform and shows six Easy problems with prerequisite lessons and related local warm-ups.

After lesson 14, try [Binary Search](https://leetcode.com/problems/binary-search/); after lesson 15, try [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) and [Two Sum](https://leetcode.com/problems/two-sum/); after lesson 22, try [Valid Parentheses](https://leetcode.com/problems/valid-parentheses/). Complete one before opening another. Use [NeetCode 250](https://neetcode.io/practice/practice/neetcode250) as a topic map, [LeetCode Programming Skills](https://leetcode.com/studyplan/programming-skills/) for implementation fluency, and later [LeetCode 75](https://leetcode.com/studyplan/leetcode-75/) for interview preparation. NeetCode advises knowing loops, conditions, and functions before beginning its lists: [How to Use NeetCode Effectively](https://neetcode.io/courses/lessons/how-to-use-neetcode-effectively). External LeetCode submissions are not automatically synchronized with this local tracker.

## Source priorities

1. **Main C++ explanation:** the original lessons here, checked against [LearnCpp](https://www.learncpp.com/), a free modern C++ tutorial for learners with no programming experience.
2. **Extra examples:** the existing `content/library/cpp/examples/` files, [CodeWithHarry’s C++ tutorial](https://www.codewithharry.com/tutorial/overview/cplusplus-overview), and the [C++/OOP crash course](https://adityogi.github.io/learn-cpp-oops/). These are optional ways to hear the same idea again.
3. **Reference:** [cppreference](https://en.cppreference.com/w/) for language/library details, and Herbert Schildt’s [*C++: The Complete Reference*, 4th ed.](https://www.mheducation.com/highered/mhp/product/c-complete-reference-4th-edition.html) if you already own it. That edition was published in 2002, so use it to look up concepts, not as the sole guide to modern C++.
4. **Coding Club RVCE:** local CP roadmap, Bootkit, Placement Prep, and related repositories remain in Resources as context and optional reading. Do not present club participation as part of the course.

## Site behavior

- Home: C++ progress percentage, one next lesson, and one small task. Keep other sections behind Learn, Practice, and More.
- Learn C++: show the 12 foundations with lesson, quiz, and task progress; offer one optional topic-matched YouTube explanation per session.
- DSA: a separate tab for the introduction, platform orientation, Easy problem ladder, maths, and full 24-lesson roadmap.
- Lessons: one concept, a code trace, one task, and a short MCQ check with explanations.
- Practice: start with the task related to the current lesson; let learners reveal hints one at a time.
- Mocks: begin with a general first-year C++/OOP quiz. Adapt its topics when an actual exam syllabus or past paper is supplied.
- Progress: separate lesson completion, MCQ checks, coding tasks, and mock scores; suggest one weak topic to revisit.
- Python: a separate optional 32-lesson path. Start with nine basics, spend seven lessons on classes and OOP, then study nine data/ML prerequisites and seven web lessons introducing HTTP, Flask, FastAPI, and Django. Each lesson has a prediction, a change to try, a quick check, a video, and account-saved completion. Standalone examples run in the local editor; package and framework examples give terminal setup and source links. It does not interrupt the first C++ lesson.

The public site remains a later deployment. This local preview has per-account progress and a local C++ runner. Public code execution will require the dedicated isolated runner described in `PUBLIC_LAUNCH.md`.

## Pattern recognition and reasoning loop

For each new DSA topic, start with a tiny input and a correct slow solution. Identify the repeated work or invariant, derive an improved method, estimate time and space from the constraints, and test edge cases. Solve several variations before changing topics. When stuck, write down the missing insight, review one explanation, and implement again without looking. Use the practice reflection and revisit queue for patterns and mistakes rather than treating a sheet as a completion target.

The DSA track includes guided derivations for all 24 lessons and extra heap, trie, topological sorting, and weighted shortest-path tasks. [NeetCode](https://neetcode.io/) provides pattern walkthroughs; [Striver A2Z](https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet) gives another structured route; [Abdul Bari's algorithm introduction](https://www.youtube.com/watch?v=0IAPZzGSbME) develops fundamentals. Use [LeetCode's problemset](https://leetcode.com/problemset/) and [Code360 Problem of the Day](https://www.naukri.com/code360/problem-of-the-day) for occasional independent practice. These are references to consult when a concept needs another explanation.
