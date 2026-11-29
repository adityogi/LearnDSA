// Original beginner examples. Keep each lesson small enough for one short session.
import { pythonExtendedLessons } from './python-extended.js';
export const pythonLessons = [
  {
    id: 1, title: 'Make Python say hello', topic: 'Printing',
    idea: 'A program is a list of instructions. Python reads this file from top to bottom. print() displays a value.',
    code: 'print("Hello, world!")\nprint("I can make a computer speak.")',
    output: 'Hello, world!\nI can make a computer speak.',
    why: 'Each print() call puts its text on a new line. The quotation marks mark text; they are not printed.',
    tryThis: 'Change the second message to introduce yourself. Run it again.',
    check: 'What does print("Hi") display?', answer: 'Hi', hint: 'Only the text between the quotes appears.'
  },
  {
    id: 2, title: 'Remember a value', topic: 'Variables and types',
    idea: 'A variable is a name for a value. Python decides its type from the value: 3 is an integer, 3.5 is a decimal, and text in quotes is a string.',
    code: 'name = "Asha"\nage = 18\nprint(name)\nprint(age + 1)',
    output: 'Asha\n19',
    why: 'The name stores text. age stores a number, so age + 1 means arithmetic, not joining text.',
    tryThis: 'Change age to your age. Predict the new final line before running.',
    check: 'If score = 4, what does print(score + 2) display?', answer: '6', hint: 'Add the two numbers.'
  },
  {
    id: 3, title: 'Read input', topic: 'Input and conversion',
    idea: 'input() reads a line of text. Use int() when you need a whole number from that text.',
    code: 'name = input("Name: ")\nage = int(input("Age: "))\nprint("Hello, " + name)\nprint(age + 1)',
    input: 'Asha\n18\n', output: 'Name: Age: Hello, Asha\n19',
    why: 'The prompts appear on standard output. input() returns text; int() converts the age so addition works.',
    tryThis: 'Change the sample input to your name and age. What happens if the age is not a number?',
    check: 'What does input() give you before conversion: text or an integer?', answer: 'text', hint: 'Even when you type digits, input() starts as a string.'
  },
  {
    id: 4, title: 'Choose a path', topic: 'Conditions',
    idea: 'An if statement runs its indented block only when a condition is true. elif tests another case; else catches the rest.',
    code: 'score = 72\nif score >= 90:\n    print("A")\nelif score >= 60:\n    print("Pass")\nelse:\n    print("Try again")',
    output: 'Pass',
    why: '72 is below 90 but at least 60. Python chooses the elif block and skips else. Indentation shows which lines belong to each branch.',
    tryThis: 'Change score to 95, then 40. Predict both outputs before running.',
    check: 'With score = 95, what word is printed?', answer: 'A', hint: 'The first true branch wins.'
  },
  {
    id: 5, title: 'Repeat work', topic: 'Loops',
    idea: 'A for loop visits a sequence. range(3) supplies 0, 1, and 2; the end value is excluded.',
    code: 'for number in range(3):\n    print(number)\nprint("Done")',
    output: '0\n1\n2\nDone',
    why: 'The indented print runs three times. The final print is outside the loop, so it runs once.',
    tryThis: 'Change range(3) to range(5). Count the lines before running.',
    check: 'What is the last number from range(3)?', answer: '2', hint: 'Counting starts at zero and stops before three.'
  },
  {
    id: 6, title: 'Keep a list', topic: 'Lists and indexes',
    idea: 'A list stores values in order. Its first position is index 0. A loop can process every item without repeating code.',
    code: 'scores = [4, 7, 2]\ntotal = 0\nfor score in scores:\n    total += score\nprint(scores[0])\nprint(total)',
    output: '4\n13',
    why: 'scores[0] is the first item. total begins at zero and grows by 4, then 7, then 2.',
    tryThis: 'Add 3 to the list. Predict the new total.',
    check: 'For scores = [4, 7, 2], what is scores[1]?', answer: '7', hint: 'Index 0 is the first item; index 1 is the second.'
  },
  {
    id: 7, title: 'Work with text', topic: 'Strings',
    idea: 'A string is a sequence of characters. You can inspect a character by index and use len() to count characters.',
    code: 'word = "code"\nprint(word[0])\nprint(len(word))\nprint(word.upper())',
    output: 'c\n4\nCODE',
    why: 'Index 0 gives c. There are four characters. upper() creates uppercase text; it does not change word itself.',
    tryThis: 'Print the last character with word[-1]. Then try another word.',
    check: 'What does word[-1] give when word = "code"?', answer: 'e', hint: 'Index -1 means the final character.'
  },
  {
    id: 8, title: 'Name a reusable step', topic: 'Functions',
    idea: 'A function groups a task under a name. Parameters receive values, and return sends a result back to the caller.',
    code: 'def double(number):\n    return number * 2\n\nprint(double(4))\nprint(double(7))',
    output: '8\n14',
    why: 'Calling double(4) sets number to 4 and returns 8. The same logic works again for 7.',
    tryThis: 'Write a function called triple that returns number * 3.',
    check: 'What does double(6) return?', answer: '12', hint: 'Multiply the argument by two.'
  },
  {
    id: 9, title: 'Remember by key', topic: 'Dictionaries and sets',
    idea: 'A dictionary maps a key to a value, such as a fruit to its count. A set remembers unique values.',
    code: 'fruits = ["apple", "pear", "apple"]\ncounts = {}\nfor fruit in fruits:\n    counts[fruit] = counts.get(fruit, 0) + 1\nprint(counts["apple"])\nprint(len(set(fruits)))',
    output: '2\n2',
    why: 'The dictionary counts apple twice. The set contains only apple and pear, so its length is two.',
    tryThis: 'Add another pear and predict both lines. This is the start of the hashing pattern in DSA.',
    check: 'How many unique values are in [1, 1, 2]?', answer: '2', hint: 'A set keeps one copy of each value.'
  },
  {
    id: 10, title: 'Make a small object', topic: 'Classes and OOP',
    idea: 'A class describes an object’s data and actions. __init__ sets up each new object; self refers to that particular object.',
    code: 'class Counter:\n    def __init__(self):\n        self.value = 0\n\n    def add(self):\n        self.value += 1\n\ncounter = Counter()\ncounter.add()\ncounter.add()\nprint(counter.value)',
    output: '2',
    why: 'The new Counter starts at zero. Each call to add changes that object’s value by one.',
    tryThis: 'Create a second Counter. Does it start at zero or two? Run it to check.',
    check: 'After three calls to counter.add(), what is counter.value?', answer: '3', hint: 'It starts at zero and increases by one each call.'
  },
  ...pythonExtendedLessons
];

export const pythonLessonById = id => pythonLessons.find(lesson => lesson.id === Number(id));

export const pythonStages = [
  {id:'basics', title:'Python basics', short:'Start here', first:1, last:9, description:'Printing, values, choices, loops, collections, and functions.'},
  {id:'oop', title:'Object-oriented Python', short:'Deep OOP', first:10, last:16, description:'Classes, state, encapsulation, composition, inheritance, polymorphism, and method design.'},
  {id:'data', title:'Data science for ML', short:'Data & ML', first:17, last:25, description:'Tables, arrays, cleaning, statistics, plots, ML maths, splitting, and a first model.'},
  {id:'web', title:'Python web frameworks', short:'Build web apps', first:26, last:32, description:'HTTP first, then Flask, FastAPI, and Django with guided project examples.'}
];
