/* Questions for both games. Edit text here; keep the structure.
   Question types:
     mc    – multiple choice (options + answer index)
     order – tap tiles into the right order
     line  – tap a line (here: the line of code that does a job)
     bins  – sort each item into one of two (or three) groups
   Any question can have its own "seconds". */
window.SITE_INFO = {
 "badge": "Grade 11 · Unit 5 · Sprint 5.1 · Session 2",
 "titleText": "Recursion Games",
 "warmup": {
  "label": "Warm-up",
  "sub": "Guess today’s topic"
 },
 "wrapup": {
  "label": "Wrap-up",
  "sub": "Two ways challenge"
 }
};
window.GAMES = {
 "warmup": {
  "badge": "Unit 5 · Sprint 5.1 · Session 2 · Warm-up",
  "name": "Count It Up!",
  "titleHTML": "<span class=\"c1\">C</span><span class=\"c2\">o</span><span class=\"c3\">u</span><span class=\"c4\">n</span><span class=\"c5\">t</span><br><span class=\"c1\">I</span><span class=\"c2\">t</span> <span class=\"c3\">U</span><span class=\"c4\">p</span><span class=\"c5\">!</span>",
  "intro": "Real-life number puzzles hide today’s mystery topic. Every correct answer flips letters. Crack it for +200!",
  "rules": [
   "Play on your own device (or with your partner)",
   "Faster answers = more points",
   "3 right in a row = 🔥 streak bonus",
   "Crack the topic early: +200",
   "Watch your name climb on the teacher’s screen"
  ],
  "seconds": 40,
  "points": 100,
  "floaters": [
   "5!",
   "🔁",
   "🪆",
   "×",
   "13",
   "🐚",
   "n−1",
   "0! = 1"
  ],
  "topic": "Factorial & Fibonacci",
  "mystery": {
   "label": "Today’s mystery topic",
   "phrase": "FACTORIAL AND FIBONACCI",
   "order": [
    7,
    21,
    18,
    16,
    12,
    15,
    22,
    6,
    19,
    20,
    17,
    8,
    0,
    10,
    5,
    3,
    2,
    1,
    14,
    4,
    11
   ],
   "perCorrect": 3,
   "bonus": 200,
   "accept": [
    "factorial and fibonacci",
    "factorial & fibonacci",
    "factorial fibonacci",
    "fibonacci and factorial",
    "factorial",
    "fibonacci"
   ],
   "finalQ": "Put all the clues together. What is today’s topic?",
   "finalOptions": [
    "Sorting and Searching",
    "Factorial and Fibonacci",
    "Lists and Tuples",
    "Classes and Objects"
   ],
   "finalAnswer": 1,
   "finalWhy": "Factorial and Fibonacci: two famous problems we will solve with a loop AND with recursion."
  },
  "questions": [
   {
    "type": "mc",
    "ctx": "Line-up",
    "skill": "Apply",
    "q": "3 friends line up for a photo. How many different orders are possible?",
    "options": [
     "3",
     "6",
     "9",
     "12"
    ],
    "answer": 1,
    "why": "3 × 2 × 1 = 6. That multiplication has a name: 3 factorial (3!)."
   },
   {
    "type": "mc",
    "ctx": "Warm-up code",
    "skill": "Analyze",
    "q": "Which one will STOP?",
    "options": [
     "A: a while loop that adds 1 to i until i > 5",
     "B: a function that calls itself with no base case",
     "Both",
     "Neither"
    ],
    "answer": 0,
    "why": "A stops when i becomes 6. B has no base case → RecursionError."
   },
   {
    "type": "mc",
    "ctx": "Rabbits",
    "skill": "Understand",
    "q": "A number pattern: 0, 1, 1, 2, 3, 5, 8, … What comes next?",
    "options": [
     "11",
     "12",
     "13",
     "16"
    ],
    "answer": 2,
    "why": "Each number is the sum of the two before it: 5 + 8 = 13."
   },
   {
    "type": "bins",
    "ctx": "Loop or self-call?",
    "skill": "Analyze",
    "seconds": 60,
    "q": "Sort each idea into Iterative or Recursive.",
    "bins": [
     "🔁 Iterative",
     "🪆 Recursive"
    ],
    "items": [
     {
      "t": "uses a for loop",
      "b": 0
     },
     {
      "t": "calls itself",
      "b": 1
     },
     {
      "t": "needs a base case",
      "b": 1
     },
     {
      "t": "while i <= 5:",
      "b": 0
     },
     {
      "t": "return n * f(n − 1)",
      "b": 1
     }
    ],
    "why": "Loops (for, while) are iterative. A function that calls itself, with a base case, is recursive."
   },
   {
    "type": "mc",
    "ctx": "Base case",
    "skill": "Remember",
    "q": "Last session: what stops a recursive function?",
    "options": [
     "A loop",
     "The base case",
     "print()",
     "The recursive step"
    ],
    "answer": 1,
    "why": "The base case is the exit door of the recursion."
   },
   {
    "type": "mc",
    "ctx": "Multiply",
    "skill": "Apply",
    "q": "What is 5 × 4 × 3 × 2 × 1?",
    "options": [
     "15",
     "60",
     "120",
     "100"
    ],
    "answer": 2,
    "why": "5 × 4 = 20, × 3 = 60, × 2 = 120, × 1 = 120. That is 5! (5 factorial)."
   },
   {
    "type": "order",
    "ctx": "Spiral",
    "skill": "Apply",
    "seconds": 50,
    "q": "Put the start of the famous sequence in order.",
    "sub": "Tap the tiles from first to last",
    "tiles": [
     "2",
     "0",
     "1",
     "3",
     "1"
    ],
    "answer": [
     "0",
     "1",
     "1",
     "2",
     "3"
    ],
    "why": "0, 1, then each number is the sum of the two before: 1, 2, 3 … the Fibonacci sequence!"
   }
  ],
  "endHTML": "<div class=\"reveal\"><span class=\"pill\">Today's topic</span><div class=\"big\">Factorial &amp; Fibonacci</div><p class=\"lede\">Two famous problems, solved two ways: with a loop and with recursion.</p></div>\n<div class=\"recap\"><div><b>n!</b>5! = 5×4×3×2×1 = 120</div><div><b>Fibonacci</b>0, 1, 1, 2, 3, 5, 8, 13</div><div><b>2 ways</b>🔁 loop · 🪆 recursion</div></div>"
 },
 "wrapup": {
  "badge": "Unit 5 · Sprint 5.1 · Session 2 · Wrap-up",
  "name": "Two Ways!",
  "titleHTML": "<span class=\"c1\">T</span><span class=\"c2\">w</span><span class=\"c3\">o</span><br><span class=\"c4\">W</span><span class=\"c5\">a</span><span class=\"c1\">y</span><span class=\"c2\">s</span><span class=\"c3\">!</span>",
  "intro": "Ten challenges on factorial and Fibonacci, iterative and recursive. Prove you can solve them both ways!",
  "rules": [
   "Play on your own device (or with your partner)",
   "Faster answers = more points",
   "3 right in a row = 🔥 streak bonus",
   "Sort cards, order tiles and tap code lines",
   "Watch your name climb on the teacher’s screen"
  ],
  "seconds": 45,
  "points": 100,
  "floaters": [
   "n!",
   "🔁",
   "🪆",
   "120",
   "0! = 1",
   "F(n)",
   "13",
   "55"
  ],
  "topic": "Factorial & Fibonacci",
  "exit": {
   "q": "Which method uses a loop to calculate factorial: iterative or recursive? Explain how you know.",
   "placeholder": "The iterative method…",
   "model": "The iterative method uses a loop: it starts with result = 1 and multiplies by every number from 1 to n. The recursive method calls itself with n − 1 until it reaches the base case 0! = 1."
  },
  "questions": [
   {
    "type": "mc",
    "ctx": "Definition",
    "skill": "Remember",
    "q": "What is n! (n factorial)?",
    "options": [
     "n + (n − 1) + … + 1",
     "n × (n − 1) × … × 1",
     "n × n",
     "the n-th Fibonacci number"
    ],
    "answer": 1,
    "why": "The product of all positive integers up to n."
   },
   {
    "type": "mc",
    "ctx": "Iterative",
    "skill": "Apply",
    "q": "What does factorial_iterative(4) return?",
    "options": [
     "10",
     "16",
     "24",
     "4"
    ],
    "answer": 2,
    "why": "1 × 2 × 3 × 4 = 24.",
    "show": [
     "def factorial_iterative(n):",
     "    result = 1",
     "    for i in range(1, n + 1):",
     "        result *= i",
     "    return result"
    ]
   },
   {
    "type": "line",
    "ctx": "Base case",
    "skill": "Analyze",
    "q": "Tap the line that is the BASE CASE.",
    "code": [
     "def factorial_recursive(n):",
     "    if n == 0:",
     "        return 1",
     "    else:",
     "        return n * factorial_recursive(n - 1)"
    ],
    "answer": 1,
    "why": "if n == 0: stops the recursion. 0! = 1."
   },
   {
    "type": "mc",
    "ctx": "Base case",
    "skill": "Remember",
    "q": "What does factorial(0) return?",
    "options": [
     "0",
     "1",
     "An error",
     "None"
    ],
    "answer": 1,
    "why": "By definition 0! = 1: that is the base case."
   },
   {
    "type": "mc",
    "ctx": "Trace",
    "skill": "Apply",
    "q": "factorial_recursive(3) = 3 × factorial(2) = 3 × 2 × factorial(1) = …",
    "options": [
     "3 × 2 × 1 × 1 = 6",
     "3 × 2 = 6, then it stops at factorial(1)",
     "3 + 2 + 1 = 6",
     "An error"
    ],
    "answer": 0,
    "why": "…= 3 × 2 × 1 × factorial(0) = 3 × 2 × 1 × 1 = 6."
   },
   {
    "type": "mc",
    "ctx": "Fibonacci",
    "skill": "Apply",
    "q": "What is F(7)? (F(0) = 0, F(1) = 1)",
    "options": [
     "8",
     "11",
     "13",
     "21"
    ],
    "answer": 2,
    "why": "0, 1, 1, 2, 3, 5, 8, 13: F(7) = 13."
   },
   {
    "type": "line",
    "ctx": "Iterative Fibonacci",
    "skill": "Analyze",
    "q": "Tap the line that moves the last two numbers forward.",
    "code": [
     "def fibonacci_iterative(n):",
     "    a, b = 0, 1",
     "    if n == 0:",
     "        return a",
     "    for _ in range(2, n + 1):",
     "        a, b = b, a + b",
     "    return b"
    ],
    "answer": 5,
    "why": "a, b = b, a + b: b becomes the new sum, a takes the old b."
   },
   {
    "type": "mc",
    "ctx": "Efficiency",
    "skill": "Evaluate",
    "q": "Why is fibonacci_recursive slow for a large n?",
    "options": [
     "It uses a loop",
     "Each call makes two more calls and repeats work",
     "It has no base case",
     "Python cannot add big numbers"
    ],
    "answer": 1,
    "why": "F(10) needs 177 calls, but the loop needs only 9 steps."
   },
   {
    "type": "bins",
    "ctx": "Which method?",
    "skill": "Analyze",
    "seconds": 60,
    "q": "Sort each line into Iterative or Recursive.",
    "bins": [
     "🔁 Iterative",
     "🪆 Recursive"
    ],
    "items": [
     {
      "t": "result *= i",
      "b": 0
     },
     {
      "t": "return n * f(n − 1)",
      "b": 1
     },
     {
      "t": "a, b = b, a + b",
      "b": 0
     },
     {
      "t": "if n <= 1: return n",
      "b": 1
     },
     {
      "t": "for i in range(1, n + 1):",
      "b": 0
     }
    ],
    "why": "Loops and running variables = iterative. Self-calls with base cases = recursive."
   },
   {
    "type": "order",
    "ctx": "Write it",
    "skill": "Create",
    "seconds": 60,
    "q": "Build factorial_recursive(n) in the right order.",
    "sub": "Tap the lines in order",
    "tiles": [
     "return n * factorial_recursive(n - 1)",
     "def factorial_recursive(n):",
     "return 1",
     "if n == 0:"
    ],
    "answer": [
     "def factorial_recursive(n):",
     "if n == 0:",
     "return 1",
     "return n * factorial_recursive(n - 1)"
    ],
    "why": "Header, base case (if n == 0: return 1), then the recursive step."
   }
  ],
  "endHTML": "<div class=\"recap\"><div><b>🔁 Iterative</b>loop: result *= i · a, b = b, a + b</div><div><b>🪆 Recursive</b>n × f(n − 1) · f(n − 1) + f(n − 2)</div><div><b>Base cases</b>0! = 1 · F(0) = 0, F(1) = 1</div></div>"
 }
};
