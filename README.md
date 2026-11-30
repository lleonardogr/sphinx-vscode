<p align="center">
  <img src="media/logo/banner.png" alt="Sphinx: a geometric sphinx sitting between code brackets" width="100%">
</p>

# Sphinx Challenges for VS Code

[![VS Code Marketplace](https://img.shields.io/visual-studio-marketplace/v/lleonardogr.sphynx?label=VS%20Code%20Marketplace)](https://marketplace.visualstudio.com/items?itemName=lleonardogr.sphynx)
[![Installs](https://img.shields.io/visual-studio-marketplace/i/lleonardogr.sphynx)](https://marketplace.visualstudio.com/items?itemName=lleonardogr.sphynx)
[![Open VSX](https://img.shields.io/open-vsx/v/lleonardogr/sphynx?label=Open%20VSX)](https://open-vsx.org/extension/lleonardogr/sphynx)
[![CI](https://github.com/lleonardogr/sphinx-vscode/actions/workflows/ci.yml/badge.svg)](https://github.com/lleonardogr/sphinx-vscode/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/lleonardogr/sphinx-vscode)](https://github.com/lleonardogr/sphinx-vscode/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

> *Like the sphinx of the legend, Sphinx asks you questions, and you only pass if you answer them right.*

Coding challenges checked by tests, right inside VS Code, in **English or Portuguese**, running fully offline on the student's machine, with optional **AI hints** from a local model or your own API key. **Introduction to Programming** comes in two languages, **Java** and **C#**: the same course, from the basic syntax to data structures, object-oriented programming and the Stream API, with LINQ in place of streams in the C# version. **CS Fundamentals** teaches the theory new students need about how computers work, starting with number systems. **C Programming** takes students who know Java down to pointers, memory and linked lists. **Data Structures & Algorithms** has just started: it teaches what makes a solution fast enough, with tests big enough to tell.

📘 **Guides:** [Creating your own challenges](docs/creating-challenges.md) · [Tests](docs/creating-challenges.md#tests-mixed-challenges) · [Quizzes](docs/quizzes.md) · [Exams](docs/exams.md) · [AI hints](docs/ai-hints.md) · [Content guide](docs/content-guide.md)

Students pick a challenge from the **Sphinx** sidebar. The problem statement opens on the left and a `Main.java` file on the right. **Run** checks the sample tests, **Run with this input** and **Run in Terminal** let them try their own input, and **Submit** also runs the hidden tests and marks the challenge as solved.

**[Install from the VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=lleonardogr.sphynx)**, or search for **Sphinx** in the Extensions view. Using **Cursor**, VSCodium or Windsurf? It's on **[Open VSX](https://open-vsx.org/extension/lleonardogr/sphynx)** too.

![Solving FizzBuzz in Sphinx: write the code, run the sample tests, submit, and the challenge is marked as solved](media/screenshots/demo.gif)

## The learning path (101 challenges)

The sidebar lists numbered **units** in teaching order. Each unit runs from easy to harder challenges, ends with its quiz, and the last unit of a stage ends with a bigger **test** that mixes everything so far. Every unit opens with a **quick guide**: a one-minute summary around a short code example, the mistake to watch out for, and one curated page to read. It opens as an **interactive notebook**: step-by-step pictures of the idea, experiments to run and change, and short exercises with tests that print ✓, before the unit's challenges.

| Unit | Challenges | Quiz and tests |
|------|------------|----------------|
| 1 · Basics | Hello World · Greeting with Variables · Arithmetic Operators · Rectangle Area · Celsius to Fahrenheit · Time Converter (`/` and `%`) · Split the Bill (rounding cents) | Java Basics Quiz |
| 2 · Conditionals | Even or Odd · Largest of Three · Grade Calculator (`if`/`else if`) · Day of the Week (`switch` statement) · Weather Label (ternary `? :`) · Leap Year · Days in a Month (switch expression) · Triangle Classifier · Shipping Cost (chained rules) | Conditionals Quiz |
| 3 · Loops | Count to N (`for`) · Sum 1..N · Multiplication Table · Sum Until Zero (`do-while`) · Factorial · FizzBuzz · Sum of Digits (`while`) · Collatz Steps (`while`) · Number Pyramid (nested loops) · Guess the Number · Primes up to N | Loops Quiz · Test: Calculator Menu |
| 4 · Strings & Characters | Reverse a String · Count Vowels · Initials · Title Case · Palindrome · Password Checker · Anagrams · String Compression (`StringBuilder`) | Strings Quiz · Test: Hangman Referee |
| 5 · Methods | Max of Three · Temperature Table · Prime Numbers · Power · GCD and LCM · Overloaded `area()` · Perfect Numbers (helper methods) | Methods Quiz |
| 6 · Arrays | Array Sum · Largest and Smallest · Reverse an Array · Count Occurrences · Above Average (for-each) · Second Largest · Rotate an Array · Bubble Sort · Matrix Sums (2D) · Binary Search · Tic-Tac-Toe Winner (2D) | Arrays Quiz |
| 7 · Collections | To-Do List (`ArrayList`) · Unique Words (`HashSet`) · First Occurrences (`LinkedHashSet`) · Word Frequency (`HashMap`) · Phone Book (`TreeMap`) · Ticket Queue (`ArrayDeque`) · Weekly Hours (`EnumMap`) · Balanced Brackets (stack) · Most Common Words | Collections Quiz · Tests: Grade Book Menu · Inventory Menu |
| 8 · Object-Oriented Programming | Your First Class · Rectangle Class · Book with `toString()` · Points as Records · ID Generator (`static`) · Bank Account (encapsulation) · Coins (`enum`) · Shapes (inheritance) · Animals (interfaces) · Equal Points (`equals`/`hashCode`) · Payroll (polymorphism) | OOP Quiz · Test: Library System |
| 9 · Exceptions | Safe Division (`try`/`catch`) · Parse Numbers · Ask Until Valid · Insufficient Funds (custom exception) · Robust Calculator | Exceptions Quiz |
| 10 · Recursion | Recursive Factorial · Recursive Digit Sum · Fibonacci (memoization) · Recursive Palindrome · Tower of Hanoi | Recursion Quiz |
| 11 · Lambdas & Streams | Sort with a Comparator (lambdas) · Even Squares (`filter`/`map`) · Stream Statistics · Clean Up a Name List (`distinct`/`sorted`) · Pass or Fail (`partitioningBy`) · Group Words by Length (`groupingBy`) · Top 3 Scorers (comparators, `limit`) · Word Index (`flatMap`). Solved without loops. | Streams Quiz · Test: Student Report |
| Others | Word Counter · Grade Report · Caesar Cipher: [example challenges](custom/) to copy when writing your own | |

Three exams close the stages, each with a quiz and three private coding questions: **Exam 1: Basics to Strings** (units 1–4, 60 minutes), **Exam 2: Building Blocks** (units 5–7, 75 minutes) and the **Final Exam** (the whole course, focused on units 8–11, 120 minutes).

## CS Fundamentals

The second subject covers what new students should know about **how a computer works**: 8 units, from the processor and memory to number systems, text, logic, algorithms and networks, with 8 reading guides, 8 quizzes, 32 challenges, 2 tests and 2 exams. Switch to it with the 📚 button at the top of the sidebar (**Switch Subject…**). Each unit starts with a **reading guide**: a short summary with a diagram, the unit's objectives, and curated videos, articles and interactive pages from the web. It opens as an **interactive notebook**, with step-by-step pictures, small Java experiments to run and change, and short exercises. Then come the challenges, in the notebook or the problem panel, and a quiz:

| Unit | Lessons | Challenges (plus the unit's quiz) |
|------|---------|-----------------------------------|
| 1 · How Computers Work | How a Computer Works (reading guide: Crash Course, GeeksforGeeks) | Instruction Decoder · Stack Machine · Cache Simulator · Tiny CPU (a fetch–decode–execute simulator) |
| 2 · Number Systems | Number Systems (reading guide: Math is Fun, Cisco Binary Game) | Binary to Decimal · Decimal to Binary · Hex to Decimal · Base Converter (any base from 2 to 36) |
| 3 · Bits and Bytes | Bits and Bytes (reading guide: Crash Course, NIST, GeeksforGeeks) | How Many Bits? · Storage Units (MB vs MiB) · Download Time · Read a BMP Header (little-endian) |
| 4 · Representing Numbers | Representing Numbers (reading guide: Ben Eater, The Floating-Point Guide, Computerphile) | Two's Complement · Read a Signed Byte · Overflow Detector · Binary Fractions · Test: Programmer's Calculator |
| 5 · Text, Images and Sound | Text, Images and Sound (reading guide: Crash Course, Joel Spolsky on Unicode) | Case Flipper · Run-Length Encoding · Hex Colors (and readable text) · UTF-8 Encoder |
| 6 · Logic and Bitwise Operations | Logic and Bitwise Operations (reading guide: Crash Course, NandGame, GeeksforGeeks) | Parity Bit · Permission Flags · Ripple-Carry Adder · 8-bit Register |
| 7 · Algorithms and Complexity | Algorithms and Complexity (reading guide: Crash Course, CS50, VisuAlgo) | Search Steps · Selection Sort Trace · Fast Power (O(log n)) · Pair Sum: Slow and Fast |
| 8 · Networks and the Internet | Networks and the Internet (reading guide: Crash Course, How DNS Works, freeCodeCamp) | Valid IPv4 Address · Read an HTTP Request · Subnet Calculator · Routing Table (longest prefix match) · Test: Packet Inspector |

Two **tests** close the stages with a bigger program that mixes units: **Programmer's Calculator** (binary, hex and two's complement with carry and overflow flags, after unit 4) and **Packet Inspector** (decode a real IPv4 and UDP packet and check its checksum, after unit 8). Two closed **exams**, each with a quiz and three private coding questions: **CS Exam 1: Data Representation** (units 1–5, 90 minutes: Fits in a Type, Hex Dump, Base64 Encoder) and the **CS Final Exam** (the whole subject, focused on units 6–8, 120 minutes: Gray Code, Merge Step, DNS Resolver).

![A CS Fundamentals lesson, Place Value and Binary, with a diagram of the byte 10110010 adding up to 178, and the Number Systems unit in the sidebar](media/screenshots/lesson.png)

Each item shows the Java it needs, with your progress: for example **Needs: Introduction to Programming (Java) · Loops · 7/12**. Nothing is locked.

## C Programming

The third subject, for students who already know Java: 9 units, from *From Java to C* to pointers, dynamic memory, structs and linked lists, with 9 quick guides, 9 quizzes, 41 challenges, 2 tests and 2 exams. Each quick guide opens as a notebook whose C cells Sphinx compiles like the challenges. C challenges are compiled as C17 with warnings and, where the compiler supports them, memory checks that explain a memory error with its line. On Windows, Sphinx offers to download a portable C compiler (no installation or admin rights needed).

| Unit | Lessons | Challenges (plus the unit's quiz) |
|------|---------|-----------------------------------|
| 1 · From Java to C | From Java to C (quick guide: CS50, freeCodeCamp) | Receipt Line (`printf` widths) · Character Codes (`getchar`, a checksum) · Odometer (16-bit unsigned wrap-around) · Day of the Year (`switch` fall-through) · Command-Line Calculator (`scanf`'s return value) |
| 2 · Functions | Functions in C (quick guide: Beej's Guide, freeCodeCamp) | Dice Roller (`static` state) · Luhn Check · Month Calendar (helper functions) · Change Making (recursion) · Expression Evaluator (mutual recursion, prototypes) |
| 3 · Arrays | Arrays in C (quick guide: Beej's Guide, CS50) | Histogram · Sieve of Eratosthenes (a 10-million array) · Ring Buffer · Game of Life (2D) · Big Factorial (1000! digit by digit) |
| 4 · Strings | Strings in C (quick guide: Beej's Guide, CS50) | Word Stats (`fgets`) · Vigenère Cipher · Label Printer (safe truncation) · CSV Fields (quoted fields) · Word Wrap · Test: Inventory Report |
| 5 · Pointers | Pointers (quick guide: Beej's Guide, CS50) | Sort Three (`int *` parameters) · Stats Through Pointers (output parameters) · Reverse Words (two pointers, in place) · Find Every Match (a pointer-returning search) · Multi-Key Sort (`qsort` and comparison functions) |
| 6 · Dynamic Memory | Dynamic Memory (quick guide: Beej's Guide, CS50) | Unknown Count (`realloc`, doubling) · Longest Line (a growing buffer) · Pascal's Triangle (rows of different lengths) · Matrix Multiply (sized from the input) |
| 7 · Structs | Structs (quick guide: Beej's Guide, freeCodeCamp) | Fractions · Student Records (an array of structs and `qsort`) · Bank Ledger (`enum`) · Point in Polygon |
| 8 · Bits and Bytes in C | Bits and Bytes in C (quick guide: Beej's Guide) | Count the Bits · RGB565 Colors (packing fields) · Float Anatomy (IEEE 754 with `memcpy`) · CRC-32 |
| 9 · Linked Data Structures | Linked Data Structures (quick guide: CS50, Beej's Guide) | RPN Calculator (a linked stack) · Printer Queue (a linked queue) · Undo and Redo (doubly linked) · BST Word Counter (a binary search tree) · Test: Line Editor |

Two closed **exams**, each with a quiz and three private coding questions: **C Exam 1: Foundations** (units 1–4, 90 minutes: Digital Clock, Number to Words, Bracket Checker) and the **C Final Exam** (the whole subject, focused on units 5–9, 120 minutes: Text Buffer, Sorted Linked List, LRU Cache). The C quizzes' "what does this print?" questions run real C.

## Data Structures & Algorithms

The fourth subject, for students who know Java's arrays, collections and methods: it turns Big O into practice. Each unit has a reading guide, opened as an interactive notebook with step-by-step pictures, experiments and short exercises, a quiz and four challenges, and every challenge has hidden tests with up to 200,000 values, generated when the test runs, so a loop inside a loop runs out of time while a better approach finishes in a fraction of a second. Units 1 to 5 are ready, with a test that closes the first half; heaps, graphs, and greedy and dynamic programming come next.

| Unit | Lessons | Challenges (plus the unit's quiz) |
|------|---------|-----------------------------------|
| 1 · Complexity & Searching | Complexity and Searching (reading guide: USACO Guide) | Repeated Tickets (a hash set, or sorting) · Log Window (binary search for boundaries) · Truck Capacity (binary search on the answer) · Rate Limiter (sorting and two pointers) |
| 2 · Sorting | Sorting (reading guide: VisuAlgo, dev.java) | Exam Scores (counting sort) · Merge Trace (bottom-up merge sort, step by step) · Calendar Merge (sorting with a comparator, then one sweep) · Ranking Distance (counting inversions with merge sort) |
| 3 · Stacks & Queues | Stacks and Queues (reading guide: dev.java, USACO Guide) | Round-Robin Scheduler (a queue) · Warmer Days (a monotonic stack) · Peak Load (a sliding-window maximum with a deque) · Calculator (precedence with two stacks) |
| 4 · Hash Tables | Hash Tables (reading guide: VisuAlgo, USACO Guide, dev.java) | Anagram Groups (a grouping key) · Longest Streak (hash set lookups) · Budget Periods (prefix sums in a map) · Hash Table (build your own) · Test: Server Log Report |
| 5 · Trees | Trees (reading guide: VisuAlgo, USACO Guide) | Org Chart (levels from a parent array) · BST Builder (insert and traverse) · Autocomplete (a trie) · Folder Sizes (totals in post-order) |

## Screenshots

| | |
|---|---|
| ![The learning path in the sidebar, a solved challenge with all tests passing, and the code](media/screenshots/learning-path.png) | ![A quiz with "what does this code print?" questions](media/screenshots/quiz.png) |
| **Learning path**: 11 units from the basics to streams, with progress | **Quizzes**: multiple choice, true or false, short answer and code output |
| ![A closed exam in progress, with a countdown in the sidebar and status bar](media/screenshots/exam.png) | ![The same interface in Portuguese](media/screenshots/portuguese.png) |
| **Exams**: timed, graded, with restriction levels | **English or Portuguese**: challenges, quizzes, exams and the interface |

## Features

- **Problem panel** with the description, examples, requirements and hints that are revealed one at a time.
- **Run / Submit** buttons in the panel and in the editor title bar (`Cmd/Ctrl+Alt+R` runs, `Cmd/Ctrl+Alt+Enter` submits).
- **Try your own input**: type any input in the problem panel and click **Run with this input** to see what your program prints. If the input matches an example, the expected output and the first differing line are shown too. It doesn't check rules and doesn't count as an attempt.
- **Run in Terminal** compiles the program and runs it in an interactive terminal, so students can type input while it runs and see exactly what it prints.
- **Clear feedback**: compiler errors show as red squiggles and link to the line, each test shows Expected vs. Your output with the first differing line, and the panel reports runtime exceptions and time-limit (infinite loop) failures.
- **Hidden tests** catch edge cases like negative numbers, zero and overflow, without revealing their input.
- **Modern Java by default, classic on request**: starter code uses Java 25+ compact source files (`void main()`, `IO.println`). Set `sphinx.java.style` to `classic` for `public class Main` starter code. Either style is **always accepted**, because only the output is checked.
- **Syntax requirements**: a challenge can require constructs (for example "use a `switch`", "create `class Square extends Shape`" or "keep `balance` private") or forbid shortcuts (`Math.max`, `reverse()`, `Math.pow`).
- **AI hints (optional, off by default)**: an AI tutor gives one hint at a time about your current code, without writing the solution. It works with a **local model** (Ollama, LM Studio: free and private), **your own API key** (Anthropic Claude or any OpenAI-compatible API), or VS Code's language models (GitHub Copilot). API keys are stored in VS Code's encrypted secret storage. See [AI hints](docs/ai-hints.md).
- **Tests**: bigger challenges that **mix several units** in one program, listed at the end of the unit they close, such as a console app with a menu (`1. Add`, `2. List`, `0. Exit`). Each one shows the skills it combines, and is graded by feeding it whole sequences of menu choices.
- **Quizzes**: short question sets (multiple choice, true or false, short answer, numbers typed in binary, decimal or hexadecimal, and "what does this code print?"), with instant feedback and explanations in practice. Exams can include them as graded questions, and the validator runs every code question to make sure its answer is right. See [Quizzes](docs/quizzes.md).
- **Exams**: timed, graded sets of questions with a countdown, limited submissions, partial credit and a results file to hand in. An exam can be **open** (hints, AI and the internet allowed) or **closed** (hints and AI off, copying and pasting blocked, time outside VS Code recorded or limited). Teachers re-grade the results files with **Verify Exam Results**. See [Exams](docs/exams.md).
- **Import**: one button in the sidebar imports the challenges, tests and exams a teacher shared, as a `.zip` or a folder. They're copied into the extension's library, solutions can be stripped for students, and **Remove Imported…** takes them out again. See [Sharing challenges with students](docs/creating-challenges.md#sharing-challenges-with-students).
- **Create your own challenges**: **Create New Challenge** sets up a ready-to-edit example, `challenge.json` gets autocomplete and validation, and **Validate Challenges** checks your tests and fills in the expected outputs. No Node.js needed. See [Creating your own challenges](docs/creating-challenges.md).
- **Back up and restore**: **Back Up Progress…** (in the sidebar's `…` menu) saves your progress, your code and the packs you imported in one `.zip`. **Restore Progress from a Backup…** brings it back on another computer or after reinstalling, merged with what is already there: nothing is lost, and an exam already taken is never replaced.
- **Command line**: a `sphinx` command in VS Code's terminal to validate content, test a solution, build a pack and verify exam results (see [Command line](#command-line)).
- **Subjects**: Introduction to Programming in Java and in C# (grouped together in the switcher), CS Fundamentals, C Programming and Data Structures & Algorithms, each with its own learning path. **Switch Subject…** (📚) changes the one in the sidebar, and its name is shown in the sidebar header. The sidebar's **Collapse All** button closes every open unit at once.
- **Lessons**: short pages to read before a unit's quiz and challenges, with a reading time, a ✓ once read, and a button to the next item.
- **Notebook lessons**: every unit's guide, in all four subjects, opens as a notebook in VS Code's notebook editor. Students follow a step-by-step storyboard of the idea (a value leaving a stack, a variable in the stack and its object in the heap), run and change small Java (JDK 25 or newer) or C experiments, and do short exercises whose tests print ✓, with no Jupyter or kernel to install (Sphinx runs the cells with the JDK and C compiler the challenges use). The notebook ends with the unit's challenges, the real practice.
- **Bonus goals**: a challenge can offer up to 3 optional, harder goals (solve it without loops, fast enough for a huge input…), checked when it passes. Earned goals become stars in the panel, the sidebar and the unit's guide.
- **Prerequisites**: an item can list the units it builds on, shown with the student's progress in each one. They're advice, unless a teacher turns on **prerequisite locks**: then the item opens once half (or all) of each unit it needs is solved.
- **Progress tracking** shows ✓ in the tree, a count per unit, and an `x/101 solved` counter for the current subject in the status bar.
- **Group by**: the filter button at the top of the sidebar groups challenges by **learning path** (units, the default), **difficulty** (Easy, Medium, Hard, then quizzes) or **progress** (not started, in progress, solved). The choice is remembered.

> **Upgrading from Tech Challenges?** Sphinx is the same extension with a new name. Install Sphinx and uninstall Tech Challenges. Your settings (`techChallenges.*` → `sphinx.*`) are copied over automatically, and your code in `tech-challenges/` keeps being used. Solved-challenge progress and saved AI keys start fresh.

## Getting started (students)

### 1. Install Java

Install a **JDK 25 or newer**, for example [Eclipse Temurin](https://adoptium.net/temurin/releases/). Then open a terminal and check it:

```bash
javac -version   # should print javac 25 or newer
```

If you can only use JDK 17–24, that works too: the extension offers to switch to classic Java.

Sphinx checks Java when it starts. If something is wrong, it warns you and shows **Java isn't ready** at the top of the sidebar. Run **Sphinx: Check Java Setup** at any time for a full report: which `javac` and `java` were found, their versions, whether modern and classic Java really compile and run, and how to fix each problem. If your JDK isn't on the PATH, **Sphinx: Choose JDK Folder…** points Sphinx at it. After installing Java, restart VS Code so it sees the new PATH.

For C challenges, **Sphinx: Check C Setup** shows which C compiler is used and whether it has memory checks. On Windows without a compiler, **Sphinx: Install Portable C Compiler…** downloads one into Sphinx's own folder, with no installation and no admin rights.

For C# challenges, **Sphinx: Check C# Setup** shows which .NET SDK is used (10 or newer), and builds and runs a test program to confirm it works; without one, it links to the download page.

### 2. Install the extension

1. Install **Sphinx** from the [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=lleonardogr.sphynx): open the **Extensions** view (`Ctrl+Shift+X` / `Cmd+Shift+X`), search for **Sphinx**, and click **Install**.

   Or, in a terminal: `code --install-extension lleonardogr.sphynx`

   In **Cursor**, VSCodium or Windsurf, search for **Sphinx** the same way: it comes from [Open VSX](https://open-vsx.org/extension/lleonardogr/sphynx).

   No internet in the classroom? Download **`sphynx-x.y.z.vsix`** from the [latest release](https://github.com/lleonardogr/sphinx-vscode/releases/latest) and use **Install from VSIX…** in the Extensions view's **`...`** menu.
2. Open a folder for your work (**File → Open Folder…**). Your code is saved in `sphinx/<challenge>/Main.java` inside it.

### 3. Solve your first challenge

1. Click the **Sphinx** icon in the Activity Bar (left side) and choose **Hello, World!** The problem opens on the left and your `Main.java` on the right.
2. Read the description and examples, then write your code.
3. Check your work, in whichever way suits you:

   | Button | What it does |
   |--------|--------------|
   | **▶ Run** (`Cmd/Ctrl+Alt+R`) | Runs the sample tests and shows expected vs. your output. |
   | **Try your own input → Run with this input** | Runs your program once with any input you type, and shows what it prints. |
   | **⌨ Run in Terminal** | Runs your program in a terminal, so you can type the input while it runs. |
   | **✔ Submit** (`Cmd/Ctrl+Alt+Enter`) | Runs all tests, including hidden edge cases. Pass them all to solve the challenge ✓. |

4. Stuck? Click **Show a hint**, or **✨ Ask AI for a hint** if your teacher or you set up [AI hints](docs/ai-hints.md).
5. Made a mess? **Reset code** brings back the starter code.
6. Want to start over? The ↺ button next to a challenge in the sidebar (**Reset Challenge**) brings back the starter code and clears its progress; next to a quiz it clears the best score. **Reset All Challenges…**, in the **…** menu at the top of the sidebar, resets everything, either progress and code or progress only. Exams are never reset.

Your program reads its input and prints the answer, and the tests compare what it prints with the expected output. Both styles work:

```java
// Modern Java (JDK 25+)
void main() {
    int n = Integer.parseInt(IO.readln());      // IO.readln() reads one line
    IO.println(n * 2);
}
```

```java
// Classic Java (JDK 17+)
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        System.out.println(n * 2);
    }
}
```

In modern Java, `IO.readln()` reads a whole line. For several numbers on one line, split it (`IO.readln().split(" ")`) or use `new Scanner(System.in)`, which compact source files can use without an import.

The file is always `Main.java`. In classic Java, the public class must be named `Main`. Other classes (OOP challenges) go in the same file, without `public`.

### Settings

| Setting | Default | Description |
| ------- | ------- | ----------- |
| `sphinx.language` | `en` | Language of Sphinx: `en` (English) or `pt-br` (Português do Brasil). Challenges, quizzes, exams, panels and messages switch at once; the program's output stays the same in both. |
| `sphinx.java.style` | `modern` | Starter code style for new challenges: `modern` (JDK 25+) or `classic` (JDK 17+). Use **Reset Code to Starter** to switch a challenge you already opened. |
| `sphinx.java.home` | (empty) | The JDK folder, if `javac` is not on your PATH. |
| `sphinx.terminalCommand` | `true` | Adds the `sphinx` command to VS Code's integrated terminals. |
| `sphinx.notebookLessons` | `true` | Opens lessons that come with a notebook (every built-in unit's guide) as the notebook. Java cells need JDK 25 or newer; with an older JDK, turn this off. Turn off to open them as reading pages. |
| `sphinx.c.compiler` | (empty) | The C compiler for C challenges, or the folder of a portable one. Empty: `cc`, `clang` or `gcc` on the PATH. |
| `sphinx.csharp.dotnet` | (empty) | The `dotnet` command for C# challenges (.NET SDK 10 or newer). Empty: `dotnet` on the PATH, then the usual install folders. |
| `sphinx.codeFolder` | (empty) | Where solutions are saved. |
| `sphinx.extraChallengePaths` | `[]` | Extra challenge folders provided by your teacher. |
| `sphinx.lockPrerequisites` | `off` | Lock challenges, tests and quizzes until the units they need are practised: `half` or `all` of each unit's challenges solved. A subject's `subject.json` can turn it on too; the stricter applies. Lessons, exams and the teacher view are never locked. |
| `sphinx.ai.provider` | `off` | AI hints provider: `ollama`, `lmstudio`, `anthropic`, `openai-compatible` or `vscode`. Run **Set Up AI Hints** for a guided setup. |

## Command line

Sphinx adds a `sphinx` command to VS Code's integrated terminal (open a new terminal after installing). It runs with VS Code itself, so nothing else needs to be installed, and it uses your Sphinx settings (Java folder, C compiler, language):

```bash
sphinx validate my-challenges              # check a folder of challenges, quizzes, lessons, exams or subjects
sphinx validate my-challenges --generate   # …and fill in the expected outputs
sphinx test fizzbuzz Main.java             # run a file against a challenge's tests (hidden ones too) and bonus goals
sphinx pack my-challenges -o class.zip     # build a pack for students, without the solutions
sphinx verify results/*.json               # re-grade exam results files and compare with their scores
sphinx help
```

`sphinx test` takes a challenge folder or the id of a built-in challenge, and records nothing: practise in VS Code to keep your progress. Exams are only taken in VS Code. To use the command in every terminal, not only VS Code's, run **Sphinx: Install 'sphinx' Command in PATH…** (no admin rights needed); **Uninstall 'sphinx' Command** removes it.

**`command not found: sphinx`?** Open a new terminal: terminals opened before Sphinx started don't have the command. If it still isn't found, your shell's startup file probably sets `PATH` to a fixed list, which drops the folders VS Code adds. Look in `~/.zshrc`, `~/.bashrc` or `~/.bash_profile` for a line like `export PATH=/usr/local/bin:/usr/bin:/bin` and add `:$PATH` to its end, so it keeps the folders already there:

```bash
export PATH=/usr/local/bin:/usr/bin:/bin:$PATH
```

## For teachers

Click the 💼 button at the top of the Sphinx sidebar (**Switch to Teacher View**) to open the **teacher view**. It lists **My Exams** (with their questions; press ▶ **Try Exam (Preview)** to take an exam yourself with the real timer and rules, in a practice attempt you can restart that never counts as a real one), **My Challenges, Quizzes & Lessons** (what you created or imported; click one to try it), and the **Tools**: create a challenge or a **lesson** (a quick guide or a reading guide, ready to fill in), your own **subjects** and **units** (or units added to the built-in subjects), which you can also delete from **Subjects & Units**, import, **export a pack** for your class (a `.zip` they import with one click, without the solutions), validate, and open your class's results as a **dashboard** (scores per question, time away, warnings, verification, CSV export). Your own exams, challenges, quizzes and lessons can be edited, exported and deleted from their right-click menu. Built-in content can be tried, used in your exams and graded, but not changed: it's part of the extension, and an update would undo any change. The 🎓 button switches back to the **student view**, where you can practise the learning path like your students.

### Share the extension with your class

Point students to the [Marketplace page](https://marketplace.visualstudio.com/items?itemName=lleonardogr.sphynx) (or the `.vsix` in the [latest release](https://github.com/lleonardogr/sphinx-vscode/releases/latest) for offline classrooms) and the [Getting started](#getting-started-students) steps above. Reference solutions (`Solution*.java`) are **never** included in the `.vsix`, but they are visible in this public repository.

To build the `.vsix` yourself:

```bash
npm install
npm run validate   # compiles the extension and checks every challenge against its reference solutions
npm run package    # creates sphinx-<version>.vsix
```

For a classroom without internet access, AI hints can use a model running on each computer, or on a school server. See [AI hints → For teachers](docs/ai-hints.md#for-teachers).

### Create your own challenges

Everything you need is in **[docs/creating-challenges.md](docs/creating-challenges.md)**: a 5-minute quick start, the file format, writing tests, the rules cookbook, validating, and sharing challenges with your class without rebuilding the extension.

In short: run **Sphinx: Create New Challenge…**, edit the generated files, then run **Sphinx: Validate Challenges in a Folder…** to check everything and fill in the expected outputs. Challenges without a `topic` appear in the **Others** section. The [`custom/`](custom/) folder has three examples you can copy.

### Give an exam

Write an `exam.json` (title, duration, open or closed, submissions per question, and questions with points), share it with your class, and re-grade the results files they hand in. Questions can be any challenge, including the bigger mixed ones from the **Tests** group. A sample exam ships with the extension. See **[docs/exams.md](docs/exams.md)**.

## Roadmap

Done:

- [x] A complete Java learning path: 11 units, from the basics to OOP, exceptions, recursion and streams, with quizzes, tests and exams
- [x] AI hints tailored to the student's code (local model or your own API key)
- [x] English and Portuguese
- [x] Publish to the VS Code Marketplace and Open VSX
- [x] A teacher view: exam previews, export packs and a class results dashboard
- [x] Subjects, lessons and prerequisites, and the complete CS Fundamentals subject: 8 units with reading guides, quizzes and challenges, plus 2 tests and 2 exams
- [x] Exam retakes after a wait, and deleting your own content in the teacher view
- [x] Lessons in Import and Export packs
- [x] Quick guides for the 11 Java units
- [x] **Create New Lesson**: a quick guide or a reading guide, ready to fill in
- [x] Teachers' own subjects and units, and units added to the built-in subjects, shared in packs
- [x] Optional prerequisite locks, turned on by the teacher for a subject or a class
- [x] Bonus goals: optional harder goals on challenges, shown as stars
- [x] Publishing to the Marketplace with Microsoft Entra ID, with no token to renew
- [x] Backing up and restoring a student's progress
- [x] A `sphinx` command line: validate, test, pack and verify, in VS Code's terminal or any terminal
- [x] C challenges with memory checks, a portable compiler for Windows, and the C Programming subject: 9 units with quick guides, quizzes and challenges, plus 2 tests and 2 exams
- [x] Big test inputs generated from a recipe, and units 1 to 5 of Data Structures & Algorithms

Content:

- [ ] Data Structures & Algorithms, units 6–8: heaps, graphs, and greedy and dynamic programming
- [ ] New subjects: SQL and graph theory

For teachers:

- [ ] Hide exam questions in the teacher view, or protect it with a PIN
- [ ] AI help for writing new challenges

For students:

- [ ] More interface languages, such as Spanish

Platform:

- [ ] More languages for challenges (Python, JavaScript, SQL, …), each with its own runner, as C has
- [ ] Practise from the command line (`sphinx list`, `open`, `submit`), sharing progress with VS Code
- [ ] The `sphinx` command as an npm package, for CI without VS Code
- [ ] A verified publisher namespace on Open VSX

## Development

```bash
git clone https://github.com/lleonardogr/sphinx-vscode.git
cd sphinx-vscode
npm install        # dependencies + the commit-message hook
npm run compile    # type-check and build to out/
```

Open the folder in VS Code and press **F5** to launch a window with the extension loaded. Then `npm run validate` checks every challenge, `npm test` runs the unit and integration tests, and `npm run package` builds the `.vsix`.

- `main` is protected. Work on a branch, open a pull request, and wait for CI (Linux, macOS and Windows; JDK 17 and 25) before merging.
- Commits and PR titles follow [Conventional Commits](https://www.conventionalcommits.org): `feat(panel): …`, `fix(terminal): …`, `docs: …`.
- Releases are created by tagging `main` **after** merging: `git tag vX.Y.Z && git push origin vX.Y.Z`.

All the details (workflow, commit types, releasing) are in [CONTRIBUTING.md](CONTRIBUTING.md).

## Contributing

Contributions are welcome, especially new challenges! Start with [Creating your own challenges](docs/creating-challenges.md) and [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
