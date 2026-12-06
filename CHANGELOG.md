# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- **A welcome banner in Run in Terminal**, for Java, C and C#. The terminal opens with SPHINX in block letters and a sphinx beside them, the challenge's title, and the language with its compiler (JDK, C compiler or .NET SDK). "Compiling…" turns into how the compile went and how long it took, the keys to press follow, typed input gets a ❯ marker and its own color, and the last line says how the program ended and how long it ran. Narrower terminals drop the sphinx, then the letters.

## [1.9.8] - 2026-12-06

### Fixed

- **Run in Terminal for C#.** It compiled `Main.cs` with `javac`, which failed with "Class names, 'Main.cs', are only accepted if annotation processing is explicitly requested". It now builds and runs it with the .NET SDK, like Submit, explains an unhandled exception with its line, and offers the .NET setup when the SDK is missing.
- **Run in Terminal** no longer starts a program whose terminal was closed while it was still compiling, which left it running with no way to stop it.

## [1.9.7] - 2026-12-01

### Changed

- **Step-by-step notebooks for CS Fundamentals and Data Structures & Algorithms**, like the Java, C# and C ones. Each of the 13 lessons teaches one idea per numbered step, with an explanation, an example to run and a **Try it** that asks students to predict before running, and ends with **Common mistakes**. The slides, exercises and experiments the notebooks already had now sit in the step that teaches them, and steps that had no example got one: a toy CPU, the JIT warming up, decimal to binary, hex colors, two's complement and overflow, a picture made of characters, adding with XOR and AND, Unix permissions, longest-prefix routing, TCP putting packets in order, two pointers, counting sort, a sliding-window maximum, two stacks for `2 + 3 * 4`, grouping anagrams and the three tree traversals.

## [1.9.6] - 2026-11-30

### Added

- **Several lessons per unit.** A lesson can list the challenges that practise it (`challenges` in `lesson.json`): the sidebar then shows each lesson followed by its own challenges, and its notebook's Practice list shows only those. The validator checks that each listed challenge exists in the lesson's unit.
- **Java's OOP unit in four lessons**, each with a step-by-step notebook, slides and short exercises: *Classes and Objects* (constructors and `this`, references, `toString`, `static`), *The Four Pillars* (encapsulation, inheritance with `extends` and `super`, overriding and polymorphism, abstraction), *Interfaces and Abstract Classes* (contracts, `default` methods, abstract classes, when to use each, `Comparable`) and *Records, Enums and Equality* (records and compact constructors, enums with fields, `==` vs `equals`, `equals` and `hashCode`).
- **Java's Collections and Streams units in three lessons each.** Collections: *Lists and Sets* (inserting, sorting, set operations), *Maps* (counting with `merge`, key order, a map of lists, `EnumMap`) and *Queues and Stacks* (taking turns, undo, empty deques, `PriorityQueue`). Streams: *Lambdas and Method References* (comparators with `comparing`, `reversed` and `thenComparing`, passing behaviour to your own methods), *Stream Pipelines* (number streams and ranges, terminal operations, `Optional`) and *Collectors* (`joining`, `toMap`, `groupingBy` with a second collector, `partitioningBy`, `flatMap`).
- **Every other Java unit split the same way**, so the Java subject now has 28 lessons, each with its own challenges, slides and exercises: *Variables and Output* and *Arithmetic and Input*; *if, else and Logic* and *switch and the Ternary Operator*; *for Loops*, *while and do-while* and *Nested Loops*; *Characters and Indexes* and *Text Tools and StringBuilder*; *Parameters and Return Values* and *Breaking Problems into Methods*; *Arrays*, *Searching and Sorting* and *2D Arrays*; *try and catch* and *Throwing and Creating Exceptions*; *Thinking Recursively* and *Memoization*.
- **A new challenge, Notifications (Abstract Class)**: students write an abstract class whose `send` method does the shared work and calls the `channel` and `format` methods each subclass writes.
- **C# challenges**, the first step toward a C# Programming subject. A challenge with `Starter.cs` and `Solution.cs` is solved in `Main.cs`, a single C# file with top-level statements, built with the .NET SDK 10 or newer. Sphinx builds it once and runs the build for each test (about half a second to build, a twentieth of a second per test). Output uses a decimal point on every computer, compiler messages follow Sphinx's language, warnings about possibly null references are off for beginners, and an unhandled exception is explained with its line. Notebook cells, quiz snippets, the validator, `sphinx validate` and AI hints know C# too. The new setting `sphinx.csharp.dotnet` points to a `dotnet` outside the usual places.
- **The whole Java course in C#.** Introduction to Programming (C#) now has all 11 units of the Java subject, each idea in its C# form: 92 challenges and the 6 tests that close stages, made from the Java ones with the same statements and tests and C# starters, hints, rules and bonus goals; a quiz per unit, mostly C# snippets that run; and 28 lessons with step-by-step C# notebooks, slides and exercises. Streams become LINQ (`Where`, `Select`, `GroupBy`, `ToLookup`, `SelectMany`), collections become `List<T>`, `Dictionary`, `SortedDictionary`, `Queue<T>` and `Stack<T>`, getters become properties, and money uses `decimal`. Every C# lesson ends with a **Coming from Java?** table that pairs each Java name with its C# one.
- **Introduction to Programming (C#)**, a new subject that teaches the same class as the Java one, in C#, and solves the same problems. Its first unit, *Basics*, has two lessons with step-by-step C# notebooks, slides and exercises (*Variables and Output*: `Console.WriteLine`, types and `var`, string interpolation and number formats; *Arithmetic and Input*: integer division and `%`, `int.Parse` and `TryParse`, `+=` and `++`, `Math` and how `Math.Round` rounds halves to even), the seven Basics challenges with C# starters and hints, and a 10-question quiz with C# snippets. Each C# challenge keeps the tests of the Java challenge it comes from (`basedOn`), and a test checks that they stay the same.
- **Create New Challenge in a C# unit** writes a C# example challenge (`Starter.cs` and `Solution.cs`) that validates as it is.
- **Check C# Setup**, next to Check Java Setup and Check C Setup in the sidebar's menu: it shows which .NET SDK C# challenges use, then builds and runs a one-line program to prove it works. When the SDK is missing or older than 10, it offers the download page and the `sphinx.csharp.dotnet` setting; the "no .NET SDK" error after a run offers the check too.
- **Subject groups.** Subjects with the same `group` in `subject.json` are listed together under that title in **Switch Subject…**, followed by the other subjects.
- **Collapse All** in the sidebar: a button in the title bar of the Sphinx view (and of the teacher view) closes every open unit and section at once.

### Changed

- **Java Programming is now *Introduction to Programming (Java)*** (*Introdução à programação (Java)*), next to its C# version in the new *Introduction to Programming* group.
- **Faster validation.** The validator runs up to 4 compilers and programs at the same time, one per CPU core, across challenges, quizzes and notebook cells, keeping the report in order. `--jobs=N` sets the number, and `--shard=K/N` checks one of N parts, in `sphinx validate` and the validation script. CI splits the content between two machines per system. In this repository, pull requests validate only the subjects and challenge folders they change, every push to `main` still validates everything, and the release waits for that run instead of validating again.

## [1.9.5] - 2026-11-27

### Changed

- **Notebook lessons teach; challenges are the practice.** Every notebook, in all four subjects, now has a step-by-step **storyboard**: numbered pictures, like slides, of the unit's idea. Examples: a value leaving a stack and a queue; each variable appearing in the stack and its object in the heap; a call stack growing and shrinking; a pointer writing into `x`; `malloc`, `realloc` and `free`; a bit field read with a shift and a mask. Each notebook also has two or three short **exercises** on the basic operations, such as reversing words with a stack or a countdown written recursively, each with `check(...)` lines that print ✓ or ✗ and an answer under **Show an answer**. The challenge cells are replaced by a **Practice** list of the unit's challenges, solved in the sidebar, so the notebook no longer repeats them. The validator runs each exercise's hidden answer and requires ✓ and no ✗.
- **Detailed, step-by-step notebooks for Java Programming and C Programming.** Each of the 11 Java and 9 C notebooks now teaches one idea at a time, in 6 to 9 numbered steps, listed at the top. In *Making Decisions*, for example, the steps are comparisons, `if`, `if`/`else`, `else if` (order matters), `&&`/`||`/`!` with short-circuiting, comparing Strings, `switch`, the ternary operator and common mistakes. Each step explains the syntax, runs a short example, and ends with a 🧪 **Try it** that asks students to change something and predict the result before running. In C, the steps go from `printf` formats and `scanf`'s `&` to prototypes, `static` locals, arrays without `.length`, `'\0'`, pointers and `NULL`, `malloc`/`realloc`/`free` and the three memory bugs, struct copies and padding, bit masks, and building, walking and freeing linked lists. The guide's summary follows as a recap.

## [1.9.4] - 2026-11-25

### Added

- **Data Structures & Algorithms unit 4, *Hash Tables***: a reading guide on buckets, collisions, resizing, grouping keys and prefix sums (VisuAlgo, USACO Guide and dev.java readings, and a diagram of buckets with a collision), a 10-question quiz, four challenges (Anagram Groups, Longest Streak, Budget Periods and Hash Table, where students build their own) and the test Server Log Report, which closes units 1 to 4.
- **Data Structures & Algorithms unit 5, *Trees***: a reading guide on parent arrays, binary search trees and their height, traversals and tries (VisuAlgo and USACO Guide readings, and a BST diagram), a 10-question quiz, and four challenges: Org Chart, BST Builder, Autocomplete and Folder Sizes.
- **Generated trees.** A generated input can hold a random tree as a list of parents (`{"parents": n}`), from bushy to a chain with `maxGap`.
- **Notebook lessons.** Every unit's guide, in all four subjects (Java Programming, CS Fundamentals, C Programming and Data Structures & Algorithms), now opens as a notebook in VS Code's notebook editor, copied to `sphinx/notebooks/` so students keep their changes. Sphinx runs the cells itself, Java with the student's JDK and C with the same compiler and memory checks as the challenges, so nothing else is installed. Each notebook has the guide's text, diagram and readings, small experiments to run and change (integer division, aliased arrays, a recursive call traced, cache misses, 0.1 + 0.2, `sizeof` and padding, a linked list freed node by node, a quicksort with a bad pivot…), and a cell for each of the unit's challenges and its test: running it runs every test, hidden ones included, and counts in the student's progress. A cell starting with `// shared` defines methods or functions for the plain cells below it. The setting `sphinx.notebookLessons` opens lessons as reading pages instead. Teachers can add `lesson.ipynb` to their own lessons, and the validator runs every cell (C without warnings) and checks the challenge cells.

### Fixed

- **Validating a teacher's exam.** **Validate Challenges in a Folder…** now knows every built-in challenge, test and quiz, so an exam that uses a built-in quiz, or a CS Fundamentals, C or Data Structures challenge, as a question no longer reports an unknown question id.
- **Label Printer's starter** reads the width line with `fgets`, so a first name that starts with spaces keeps them; **String Compression's** starter says to print the original text when compressing doesn't make it shorter.
- Lesson texts: 0 needs 1 bit, a `double` has 53 bits of precision, UTF-8 length depends on the code point, `ArrayDeque`'s end operations are amortized O(1), and the notes on shifts and out-of-bounds access in C and Java are more precise.

## [1.9.3] - 2026-10-17

### Added

- **A `sphinx` command line**, in VS Code's integrated terminal with no setup: `sphinx validate <folder>` (with `--generate`), `sphinx test <challenge> <file>` (tests, hidden ones included, and bonus goals; nothing is recorded), `sphinx pack <folder>` and `sphinx verify <results.json>…`. It runs with VS Code itself, so no Node.js is needed, and uses the Sphinx settings. **Install 'sphinx' Command in PATH…** puts it in every terminal (`~/.local/bin`, or `WindowsApps` on Windows; no admin rights). The new setting `sphinx.terminalCommand` turns the terminal command off.
- **A new subject, Data Structures & Algorithms**, starting with unit 1, *Complexity & Searching*: a reading guide on time budgets, replacing nested loops, binary search boundaries and binary search on the answer (USACO Guide readings and a diagram), a 10-question quiz, and four challenges: Repeated Tickets, Log Window, Truck Capacity and Rate Limiter.
- **Data Structures & Algorithms unit 2, *Sorting***: a reading guide on merge sort, quicksort, counting sort and comparators (VisuAlgo and dev.java readings, and a diagram of merge sort's passes), a 10-question quiz, and four challenges: Exam Scores, Merge Trace, Calendar Merge and Ranking Distance.
- **Data Structures & Algorithms unit 3, *Stacks & Queues***: a reading guide on ArrayDeque as a stack and a queue, monotonic stacks and deques, and evaluating expressions (dev.java and USACO Guide readings, and a stack-and-queue diagram), a 10-question quiz, and four challenges: Round-Robin Scheduler, Warmer Days, Peak Load and Calculator.
- **Generated test inputs.** A test can describe a big input with `"generate"` (a seed and lines of numbers or characters) instead of storing it, so efficiency can be tested with 200,000 values without bloating the challenge. The input is the same on every computer, the test is always hidden, and when it runs out of time the results say the approach is too slow rather than suggesting an endless loop. A line of numbers can give each column its own range, such as a start time and a short length. Documented in [Creating your own challenges](docs/creating-challenges.md#big-inputs-generated-tests); `big()`, `ints()` and `chars()` in the content tools write them.

## [1.9.2] - 2026-10-14

### Added

- **Back up and restore progress.** **Back Up Progress…**, in the student view's `…` menu, saves the solved challenges, bonus stars, quiz scores, lessons read, exam sessions, the student's code and the packs they imported in one `.zip`. **Restore Progress from a Backup…** merges it with the computer's progress: solved stays solved, the best quiz score is kept, and an exam already on the computer is never replaced. When a code file differs, the student chooses which version stays. Settings and AI keys are not included.

## [1.9.1] - 2026-10-14

### Fixed

- **Bonus goals in the challenge panel.** The panel now lists a challenge's bonus goals before you submit, with ☆ or ★, their description and an optional hint. After a Submit, the results show which goals were earned and why the others weren't, and the stars update. Before, the list was missing and the results banner failed to appear.

## [1.9.0] - 2026-10-14

### Added

- **C exams**: **C Exam 1: Foundations** (units 1–4, 90 minutes: a quiz, Digital Clock, Number to Words and Bracket Checker) and the **C Final Exam** (the whole subject, focused on units 5–9, 120 minutes: a quiz, Text Buffer, Sorted Linked List and LRU Cache).
- **"What does this print?" questions in C.** A quiz in a C unit runs its `output` questions as C (an exam's quiz sets `"language": "c"`), and the validator compiles and runs them to check the answers. 19 questions in the C unit quizzes became output questions, so their answers are now checked against what the code really prints.
- **Subjects & Units** in the teacher view: every subject with its units. Teachers can delete their own subjects, and units they created (in their subjects or added to a built-in one), with the content inside them; folders go to the Trash. Built-in subjects and units can't be deleted, and neither can a subject's only unit.

## [1.8.1] - 2026-10-13

### Added

- **Bonus goals on 11 more Java challenges**: Split the Bill in whole cents, Even or Odd without `%`, Triangle Classifier with huge sides, a Factorial overflow guard, Reverse a String in a char array, Palindrome for whole sentences, Title Case with messy spacing, a recursive Binary Search, Most Common Words with a `PriorityQueue`, a tail-recursive factorial and Recursive Palindrome with indexes. 20 Java challenges now have one.

### Changed

- Releases publish to the VS Code Marketplace by signing in with Microsoft Entra ID (a managed identity trusted by GitHub), instead of a personal access token that would stop working on December 1, 2026.

## [1.8.0] - 2026-10-13

### Added

- **C Programming**, a new subject for students who know Java, starting with **unit 1, From Java to C**: a quick guide (CS50 and freeCodeCamp), a quiz, and five challenges: Receipt Line (`printf` widths and precision), Character Codes (`getchar` and a checksum), Odometer (16-bit unsigned wrap-around), Day of the Year (deliberate `switch` fall-through) and Command-Line Calculator (`scanf`'s return value), with bonus goals for money in cents, fall-through only and overflow checks. Units 2 to 9 are listed below.
- **C Programming unit 9, Linked Data Structures**: a quick guide (CS50, Beej's Guide to C), a quiz, and RPN Calculator, Printer Queue, Undo and Redo and BST Word Counter; and the final test, **Line Editor**, a small `ed`-style editor built on a doubly linked list.
- **C Programming unit 8, Bits and Bytes in C**: a quick guide (Beej's Guide to C), a quiz, and Count the Bits, RGB565 Colors, Float Anatomy and CRC-32, with a bonus goal for a table-driven CRC.
- **C Programming unit 7, Structs**: a quick guide (Beej's Guide to C, freeCodeCamp), a quiz, and Fractions, Student Records, Bank Ledger (with an `enum`) and Point in Polygon, with a bonus goal for points on an edge.
- **C Programming unit 6, Dynamic Memory**: a quick guide (Beej's Guide to C, CS50), a quiz, and Unknown Count, Longest Line, Pascal's Triangle and Matrix Multiply, with a bonus goal for one block per matrix.
- **C Programming unit 5, Pointers**: a quick guide (Beej's Guide to C, CS50), a quiz, and Sort Three, Stats Through Pointers, Reverse Words, Find Every Match and Multi-Key Sort (`qsort` with comparison functions).
- **C Programming unit 4, Strings**: a quick guide (Beej's Guide to C, CS50), a quiz, and Word Stats, Vigenère Cipher, Label Printer, CSV Fields and Word Wrap, with bonus goals for broken CSV quotes and hyphenating long words; and the first C test, **Inventory Report**, which parses, sorts and prints a stock report.
- **C Programming unit 3, Arrays**: a quick guide (Beej's Guide to C, CS50), a quiz, and Histogram, Sieve of Eratosthenes, Ring Buffer, Game of Life and Big Factorial, with bonus goals for a one-grid Game of Life and 10000! in base 10⁹.
- **C Programming unit 2, Functions**: a quick guide (Beej's Guide to C, freeCodeCamp), a quiz, and Dice Roller (a generator with `static` state), Luhn Check, Month Calendar, Change Making (recursion) and Expression Evaluator (a recursive descent parser), with bonus goals for a recursive Luhn sum, memoized change making and powers.
- **Create New Challenge** writes `Starter.c` and `Solution.c` for the units of a C subject. A `subject.json` says its language with `"language": "c"`.
- The validator rejects reference solutions that compile with warnings, since students see warnings with their results.

## [1.7.0] - 2026-10-12

### Added

- **Bonus goals.** A challenge can offer up to 3 optional, harder goals: a different approach (rules), more efficiency (large tests with a time limit), a constraint or more robustness. Submit checks them once the tests pass and says why one was missed; earned goals become stars in the panel, the sidebar (per challenge and per unit) and the unit's quick guide, and the AI tutor can hint toward them. They never change whether a challenge is solved. Each goal has its own reference solution, checked by the validator.
- **First bonus goals** on ten challenges: FizzBuzz without `%`, Count Vowels without `if`, Second Largest in one pass, Rotate Array with one array, Anagrams with letter counts, Word Frequency with a stream, a recursive GCD, the `% 9` digital-root shortcut, fast power, and Decimal to Binary with bit operators.
- **A portable C compiler for Windows.** When a C challenge finds no compiler, Sphinx offers to download llvm-mingw (about 180 MB) from its official GitHub release, checks it against a pinned checksum, and unpacks it into its own folder, with no installation or admin rights. It includes memory checks. **Check C Setup** shows which compiler C challenges use, and **Remove Portable C Compiler** deletes the download.
- **C challenges.** A challenge with `Starter.c` and `Solution.c` (or `"language": "c"`) is written in C: students edit `main.c`, compiled as C17 with warnings and, where the compiler supports them, memory checks. A memory error (past the end of an array, freed memory, a NULL pointer) fails the test with a plain-words explanation and the line, compiler warnings are shown with the results, and running in the terminal, exams, result verification, the validator and AI hints all work with C. The new setting `sphinx.c.compiler` picks the compiler (otherwise `cc`, `clang` or `gcc` on the PATH). This prepares a C subject.
- **Prerequisite locks**, off by default. With `sphinx.lockPrerequisites` set to `half` or `all`, or `"lockPrerequisites"` in a subject's `subject.json`, a challenge, test or quiz opens only once half (or all) of the challenges of each unit it needs are solved. Locked items show a 🔒 with what they need; opening one explains why and offers the next challenge to practise. Lessons, exams, the teacher view and items already solved are never locked.
- **Your own subjects and units.** A teacher's content folder can hold subjects of its own (a folder with a `subject.json`, laid out like the built-in ones), and units added at the end of a built-in subject, such as a "12 · Files" unit for Java. **Create New Subject…** and **Create New Unit…** in the teacher view set them up; Create New Lesson and Create New Challenge then offer the subject's folders and units. **Export a Pack** carries whole subjects with their content, students import them as usual, and the validator checks them.
- **Create New Lesson…**: in the teacher view (Tools) or the Command Palette, choose a folder, a title and a unit, then a **quick guide** (recommended for programming subjects) or a **reading guide** (for theory subjects). Sphinx writes the lesson with guidance in comments, registers its folder so it appears in its unit, and offers a preview. The validator warns while the example reading link is still there.

### Changed

- The **Custom** section is now called **Others** (**Outros** in Portuguese): it lists the lessons, challenges, quizzes and tests that belong to no unit. Content files that use `"topic": "Custom"` keep working.
- The teacher view's import tool now says **Import Challenges, Quizzes, Lessons or Exams…**, like the command.

### Fixed

- Packs for students now leave out C reference solutions (`Solution*.c`), and the importer finds them, as it does for `Solution*.java`. The packaged extension excludes them too.

## [1.6.1] - 2026-10-08

### Changed

- **Readings from open sources first.** Java guides now link to freeCodeCamp's *Java Handbook* (to the right section) and Oracle's dev.java tutorials instead of Programiz, and CS unit 8 links to freeCodeCamp's Subnet Cheat Sheet instead of a training company's guide. The content guide and the `sphinx-unit` skill now say which sources come first: official docs, then non-profit and university education, then free resources from independent authors, and commercial learning platforms only when nothing else covers the topic.
- The weekly **reading link check** now keeps one GitHub issue up to date with the readings that need attention, and closes it once they all open again. Failing links are tried twice before they are reported, a server error that lasts into the next week counts as broken, and pull requests that change a lesson's readings are checked too.

### Fixed

- In **Cursor**, opening a challenge could put `Main.java` as a second tab in the description's column. Sphinx now checks, and moves the code into its own column on the right.

## [1.6.0] - 2026-10-08

### Added

- **CS Fundamentals tests and exams.** Two tests close the stages: **Programmer's Calculator** (after unit 4: a running value shown in binary, hex, unsigned and signed, with carry, borrow and overflow flags) and **Packet Inspector** (after unit 8: decode an IPv4 and UDP packet from its bytes and check the header checksum). Two closed exams with a quiz and three private coding questions each: **CS Exam 1: Data Representation** (units 1–5, 90 minutes: Fits in a Type, Hex Dump, Base64 Encoder) and the **CS Final Exam** (the whole subject, focused on units 6–8, 120 minutes: Gray Code, Merge Step, DNS Resolver). They are listed in the CS sidebar.
- **Java quick guides**: Java units can now open with a quick guide, a lighter reading guide for programming subjects: two or three objectives, a short summary around one code example, a "Watch out" line and one curated page to read (plus an optional extra). Every Java unit has one: **Variables and Arithmetic**, **Making Decisions**, **Repeating with Loops**, **Working with Text**, **Writing Methods**, **Storing Many Values**, **Lists, Sets and Maps**, **Classes and Objects**, **Handling Errors**, **Thinking Recursively** and **Lambdas and Streams**, with Programiz, dev.java and VisuAlgo readings. The content guide and the `sphinx-unit` skill describe the format, and the validator applies its limits to programming subjects.
- **Lessons in packs**: **Import** and **Export a Pack** now carry lessons (reading guides included), with their diagrams and translations. Imported lessons appear in their unit, and in the teacher view under **My Challenges, Quizzes & Lessons**, where they can be exported or deleted.

### Changed

- The teacher view only edits the teacher's own content. Built-in exams and their questions no longer offer **Edit**, **Show in Folder** or **Export**: they're part of the extension, and an update would undo any change. **Try Exam (Preview)** and **Class Results** still work for every exam.
- **Export a Pack** lists only your own exams, challenges, quizzes and lessons, since students already have the built-in ones.
- The import commands are now **Import Challenges, Quizzes, Lessons or Exams…** and **Remove Imported Challenges, Quizzes, Lessons or Exams…**.

## [1.5.0] - 2026-10-07

### Added

- **Reading guides**: a lesson can list its learning objectives and 1 to 3 curated readings from the web (articles, videos or interactive pages), shown as cards that open in the browser, each with what to look for. The short summary keeps working offline. A weekly check reports readings whose links stopped working.
- A **content guide** for whoever writes units, including AI assistants: objectives, reading guides, the challenge ladder, quiz rules and a scoring rubric ([docs/content-guide.md](docs/content-guide.md)).

### Changed

- **CS Fundamentals, unit 1** follows the new guide: its two lessons became one reading guide (Crash Course videos on the CPU and caches, and a GeeksforGeeks article on the JVM). Two new challenges replace the formula ones: **Stack Machine** (how the JVM computes) and **Cache Simulator** (hits, misses and locality). Instruction Decoder is now the Easy challenge, and the quiz asks students to trace and calculate instead of recalling facts.
- **CS Fundamentals, unit 8** follows the guide too: one reading guide (Crash Course on the internet, the How DNS Works comic and Packet Coders on subnetting), **Read an HTTP Request** and **Routing Table** (longest prefix match) replace Packet Splitter and IP Address to Number, Subnet Calculator is now Medium, and the quiz asks students to decide and calculate.
- **CS Fundamentals, unit 6**: one reading guide (Crash Course on Boolean logic, the NandGame puzzle game and GeeksforGeeks on bitwise operators) with a half-adder diagram; **Parity Bit** (error detection) and **Ripple-Carry Adder** (adding with gates) replace Bit Checker and Truth Table; quiz prompts can now show tables.
- **CS Fundamentals, unit 5**: one reading guide (Crash Course on letters in binary and on compression, Joel Spolsky on Unicode) with a UTF-8 diagram; **Case Flipper** and **Run-Length Encoding** replace Character Codes and Media Size; **Hex Colors** now also computes the brightness and picks black or white text.
- **CS Fundamentals, unit 3**: one reading guide (Crash Course on bits and bytes, NIST on binary prefixes, GeeksforGeeks on byte order); **How Many Bits?** merges two look-alike challenges, the new **Read a BMP Header** reads little-endian numbers from a real file format, and Download Time is now Medium.
- **CS Fundamentals, unit 7**: one reading guide (Crash Course on algorithms, Harvard's CS50 notes and the VisuAlgo sorting visualizer) with a growth-curves diagram; **Fast Power** (aⁿ mod m by squaring, O(log n) instead of O(n)) replaces Count the Operations.
- **CS Fundamentals, unit 4**: one reading guide (Ben Eater on two's complement, The Floating-Point Guide and Computerphile on floating point) with a signed-byte diagram; its challenges and quiz stay.
- **CS Fundamentals, unit 2**: one reading guide (Math is Fun on binary and hexadecimal, and Cisco's Binary Game); each challenge opens with where the idea is used, and two quiz questions now target common mistakes. Every CS unit now has a reading guide.

## [1.4.0] - 2026-10-07

### Added

- **CS Fundamentals is complete**: six new units, in English and Portuguese, each with two lessons, a quiz and four challenges solved in Java (Easy, Easy, Medium, Hard):
  - **1 · How Computers Work**: the parts of a computer, the fetch–decode–execute cycle, memory and caches, and how Java runs; up to a Tiny CPU simulator.
  - **4 · Representing Numbers**: two's complement, overflow, binary fractions and floating point.
  - **5 · Text, Images and Sound**: ASCII, Unicode and UTF-8, pixels, colors and audio; up to a UTF-8 encoder.
  - **6 · Logic and Bitwise Operations**: gates, truth tables, De Morgan, bitwise operators and masks; up to an 8-bit register.
  - **7 · Algorithms and Complexity**: searching, sorting and Big O, counting the steps of each algorithm.
  - **8 · Networks and the Internet**: packets, IP, TCP and UDP, DNS, IP addresses and subnets; up to a subnet calculator.

## [1.3.0] - 2026-10-06

### Added

- **Take an exam again**: 6 hours after finishing (by default), a student can retake an exam with **Take Exam Again**. Each attempt starts fresh; the previous one is kept in its own folder with its results file, and results files say which attempt they are. Teachers set the wait with `"retakeAfterHours"` in `exam.json` (`0` for right away, `false` for a single attempt).
- **Delete** in the teacher view: right-click one of your own exams, challenges, tests or quizzes to delete it. Imported items are removed from the library; items from your own folders go to the Trash. Built-in content can't be deleted.
- **CS Fundamentals, unit 3 · Bits and Bytes**, in English and Portuguese: two lessons (Bits and Bytes, with a diagram; Kilobytes and Kibibytes), a quiz, and four challenges solved in Java: How Many Values?, Bits Needed, Storage Units (the same size in MB and MiB) and Download Time.

## [1.2.0] - 2026-10-06

### Changed

- **Sphynx is now Sphinx**, spelled like the creature of the legend. It's listed as **Sphinx Challenges** on the Marketplace and Open VSX, and the sidebar, commands and messages say Sphinx. Settings are now `sphinx.*` (for example `sphinx.java.home`), and new code is saved in `sphinx/`.
  - Nothing is lost when updating: settings, progress, quiz scores, exam sessions and saved AI keys are moved over automatically, an existing `sphynx/` code folder keeps being used, and exam results files saved before the rename still verify.
  - The extension id stays `lleonardogr.sphynx`, so it updates in place.

## [1.1.0] - 2026-10-06

### Added

- **CS Fundamentals**, a second subject about how computers work, in English and Portuguese. Its first unit, **2 · Number Systems**, has two lessons (Place Value and Binary; Hexadecimal and Octal), a quiz and four challenges solved in Java: Binary to Decimal, Decimal to Binary, Hex to Decimal and Base Converter (any base from 2 to 36).
- **Subjects**: the student view shows one subject at a time. **Switch Subject…** (📚) changes it, the sidebar header shows its name, and the status bar counts its challenges. Exams are listed under their subject, and an exam in progress is always shown.
- **Lessons**: short pages to read before a unit's quiz and challenges, with images, a reading time, **Mark as read** (a ✓ in the sidebar) and a button to the next item. Teachers can write their own (`lesson.json` and `lesson.md`).
- **Prerequisites**: challenges, quizzes and lessons can list the units they build on (`"requires": ["Loops"]`). The sidebar shows *needs Loops*, and the panel shows each unit with the student's progress (**Needs: Java Programming · Loops · 7/12**). Nothing is locked.
- **Number questions** in quizzes: the student types a number in binary, octal, decimal or hexadecimal, and it's compared by value (prefixes like `0b` and `0x`, spaces and leading zeros are fine), with an optional tolerance for decimals.
- **Teacher view**: a second view of the Sphynx sidebar for teachers, opened with the 💼 button (**Switch to Teacher View**). It lists **My Exams** with their questions (click one to edit it), **My Challenges & Quizzes** (only the teacher's own imported or folder content; click one to try it) and the **Tools** (create, import, validate, verify exam results, AI setup). Right-click an item to **Edit** it or **Show in Folder**. The 🎓 button switches back to the **student view**, which no longer shows the authoring buttons. The choice is remembered.
- **Export a Pack for Students…**: in the teacher view (Tools, or right-click an item), choose exams, challenges and quizzes and save them as a `.zip` that students import with one click. **For students** leaves the reference solutions out; **For teachers** keeps them. The teacher's own challenges an exam uses are added automatically.
- **Class Results…**: in the teacher view (Tools, or right-click an exam), open a folder of your class's results files as one dashboard: average, median, highest, lowest and the hardest question; one sortable row per student with points per question, time taken, time away, how the exam ended and the integrity warnings; **Verify all** re-grades every file and flags edited scores; **Export CSV** for a spreadsheet.
- **Try Exam (Preview)**: in the teacher view, ▶ next to an exam starts a preview attempt with the real questions, timer and restrictions. It has its own answers and results, never counts as a real attempt, appears under the exam with the score per question, and can be finished, opened or restarted from its right-click menu.
- Automated tests: unit tests for grading, exams, the learning path, content, import and the Java runner, and integration tests that start VS Code and go through challenges, resets, grouping, languages, a full exam and an import. CI runs them on every pull request.

### Changed

- **Reset All Challenges…** moved from a button at the top of the student sidebar to its **…** menu, so it isn't clicked by accident. It also clears the lessons marked as read.
- Releases are also published to **[Open VSX](https://open-vsx.org/extension/lleonardogr/sphynx)**, so Sphynx can be installed in Cursor, VSCodium, Windsurf and Gitpod.
- Both publish steps skip a version that is already published, so a release can be re-run safely.

### Fixed

- Starting an exam could lose the exam a moment later ("Start the exam first" on the first submit), because of a race in how VS Code stores extension state: when two saves happen close together, the older one could replace the newer. Progress, quiz scores and exam sessions are now protected against it.

## [1.0.2] - 2026-10-06

### Changed

- Sphynx is on the **[VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=lleonardogr.sphynx)**: the README now installs from there (the `.vsix` is still attached to every release for offline classrooms), and it has a demo GIF and screenshots of the learning path, quizzes, exams and the Portuguese interface.
- The release workflow can be re-run after a failed Marketplace publish: it keeps the existing GitHub Release instead of failing.

## [1.0.1] - 2026-10-05

### Changed

- Sphynx is now published on the **VS Code Marketplace** by the publisher `lleonardogr`, so the extension id is now `lleonardogr.sphynx`. VS Code treats it as a new extension: if you installed an earlier `.vsix`, uninstall the old Sphynx (`class-plugin.sphynx`) after installing this one.
  - Imported challenges, quizzes and exams, and the solutions saved when no folder is open, are copied over automatically the first time it starts.
  - Progress (solved marks and quiz scores) starts again from zero. Code saved in your workspace's `sphynx/` folder is not affected.

## [1.0.0] - 2026-10-05

### Added

- **Reset Challenge**: a button next to each challenge in the sidebar (also in its right-click menu and the Command Palette) that brings back the starter code and clears the challenge's progress (solved mark and attempts). Next to a quiz, **Reset Quiz Score** clears its best score.
- **Reset All Challenges…**: a button at the top of the sidebar that resets every challenge and quiz. Choose **Progress and Code** (all code goes back to the starter code) or **Progress Only** (code files are kept, like the old Reset All Progress). Exams are not affected.

## [0.9.0] - 2026-10-05

### Added

- **Group challenges by** learning path, difficulty or progress: a new filter button at the top of the sidebar (and the **Sphynx: Group Challenges By…** command). In the difficulty and progress views each challenge shows its unit, items keep the teaching order inside each group, and the choice is remembered.
- **New content for units 1–4**, in English and Portuguese:
  - 12 challenges: Time Converter and Split the Bill (Basics); Triangle Classifier and Shipping Cost (Conditionals); Number Pyramid, Guess the Number and Primes up to N (Loops); Initials, Title Case, Password Checker, Anagrams and String Compression (Strings).
  - **Hangman Referee**, a test that closes the Strings unit.
  - **Conditionals Quiz** and **Strings Quiz**.
  - **Exam 1: Basics to Strings**: a 60-minute closed exam with a quiz and three private coding questions (Parking Fee, Digit Statistics, Word Stats).
- **New content for units 5–7**, in English and Portuguese:
  - 15 challenges: Max of Three, Temperature Table, GCD and LCM, Overloaded area() and Perfect Numbers (Methods); Second Largest, Rotate an Array, Bubble Sort, Matrix Sums, Binary Search and Tic-Tac-Toe Winner (Arrays); First Occurrences, Phone Book, Ticket Queue and Most Common Words (Collections).
  - **Methods Quiz**, **Arrays Quiz** and **Collections Quiz**.
  - **Exam 2: Building Blocks**: a 75-minute closed exam with a quiz and three private coding questions (Score Statistics, Seat Map, Class Rosters).
- **New units 9 · Exceptions and 10 · Recursion**, and new content for units 8 and 11, in English and Portuguese:
  - 18 challenges: Points as Records, ID Generator, Coins (enum), Equal Points and Payroll (OOP); Safe Division, Parse Numbers, Ask Until Valid, Insufficient Funds and Robust Calculator (Exceptions); Recursive Factorial, Recursive Digit Sum, Fibonacci, Recursive Palindrome and Tower of Hanoi (Recursion); Sort with a Comparator, Pass or Fail and Word Index (Streams).
  - Two tests: **Library System** (closes OOP) and **Student Report** (closes Streams).
  - **OOP Quiz**, **Exceptions Quiz**, **Recursion Quiz** and **Streams Quiz**. Every unit now has a quiz.
  - **Final Exam**: a 120-minute closed exam with a quiz and three private coding questions (Vending Machine, Count Paths, Sales Report).

### Changed

- The Loops and Conditionals Quiz is now the **Loops Quiz** (id `loops-quiz`): its ternary and switch questions moved to the Conditionals Quiz, and it has two new loop questions. Best practice scores of the old quiz are not carried over.
- The Grade Book Menu and Inventory Menu tests moved to orders 3 and 4, after Hangman Referee.

## [0.8.0] - 2026-10-05

### Added

- **Exam restriction levels**: each exam picks how strict it is with `"restrictions": { "level": … }`: `none`, `relaxed` (record only), `standard` (the closed-exam default: also blocks copying and pastes of 50+ characters) or `strict` (pastes of 30+ characters, and the exam finishes after 60 s outside VS Code). Single rules can be overridden next to the level, and the start dialog shows the level.
- **Exam restrictions** against the copy-to-AI-and-paste-back shortcut, on by default in closed exams and configurable per exam with a new `restrictions` block in `exam.json`:
  - `blockCopy`: the question can't be selected or copied, and Copy and Cut are blocked in the answer files. Attempts are recorded as **copy** warnings.
  - `blockPaste` / `pasteLimit` (default 50 characters): larger pastes are undone immediately and recorded. Typing, autocomplete and snippets still work.
  - `maxAwaySeconds`: a limit on the total time outside VS Code. Past it, the exam finishes automatically (`finishedBy: "away"`), even if the student hasn't come back.
  - Students now see a warning when they return after 15 seconds or more away. The results file includes the total time away, and **Verify** shows it.
  - The start dialog lists the exam's rules.

## [0.7.1] - 2026-10-05

### Added

- **Check Java Setup**: a new command (also in the sidebar's `...` menu) that compiles and runs a tiny program the same way Run, Submit and Run in Terminal do. It reports the `javac` and `java` that were found, their versions, `sphynx.java.home` and `JAVA_HOME`, and whether modern (JDK 25+) and classic Java work, with the fix for each problem.
  - It detects a missing JDK, a JDK older than 17, a `java` from a different (older) installation than `javac`, and a JDK that can't run the modern starters.
- Sphynx **checks Java when it starts**: if code can't run, it warns once and shows **Java isn't ready** at the top of the sidebar until it's fixed.
- **Choose JDK Folder…** sets `sphynx.java.home` after checking the folder has `bin/javac` (on macOS, picking the `.jdk` bundle works too) and checks again. The "Java not found" error now offers **Check Java Setup** and **Choose JDK Folder…**.

### Fixed

- The progress text "Running sample tests…" and "Submitting…" was not translated into Portuguese.

## [0.7.0] - 2026-10-05

### Changed

- **The learning path**: the sidebar now lists numbered **units** in teaching order (1 · Basics, 2 · Conditionals, 3 · Loops, 4 · Strings & Characters, 5 · Methods, 6 · Arrays, 7 · Collections, 8 · Object-Oriented Programming, 11 · Lambdas & Streams), so every challenge only uses what earlier units taught.
  - Strings and Methods come before arrays and collections; Data Structures is split into **Arrays** and **Collections**; Above Average moves from Loops to Arrays; Sum Until Zero moves up in Loops.
  - Each unit lists its challenges, then its **quiz**, then the **tests** that close a stage (a new `"unit"` field in `challenge.json`). The separate Quizzes and Tests groups are gone.
  - Challenges, quizzes and tests that belong to no unit (from teachers or imports) are grouped in the **Custom** section at the bottom.
  - Progress is kept: it is stored by challenge id. The old topic name `Variables` still works in custom content.

### Improved

- Every built-in challenge now meets the content standard:
  - 30 descriptions gained a **Things to know** section explaining the Java features involved, including the common traps (integer division, negative remainders, `int` overflow in Factorial and Collatz Steps).
  - The 5 shortest descriptions were expanded, with examples.
  - 11 challenges gained hidden edge-case tests.
- `npm run validate` (and CI) is now strict for the built-in content.

### Added

- **All built-in content in Portuguese**: the 46 challenges, 3 tests, 3 custom examples, 3 quizzes and the sample exam have Portuguese titles, descriptions, hints, rule messages and quiz texts, and 104 starters have a Portuguese version with translated comments. `npm run validate` (and CI) now requires the Portuguese translation for built-in content.
- **Portuguese (Brazil)**: a new `sphynx.language` setting (`en`, the default, or `pt-br`) switches Sphynx's language at once, without restarting.
  - The whole interface is translated: sidebar, units, challenge and quiz panels, run and submit results, exams, import, AI hints setup, terminal and messages. Command titles and settings follow VS Code's display language (`package.nls.pt-br.json`).
  - Content can carry translations next to the original: `description.pt-br.md`, a `translations` block in `challenge.json`, `quiz.json` and `exam.json`, and optional `Starter.pt-br.java`. Anything not translated falls back to English.
  - The program's output stays the same in both languages, so tests, solutions and grading are shared, and exam results are comparable.
  - AI hints answer in the Sphynx language unless `sphynx.ai.responseLanguage` is set.
  - The validator's `--lang=pt-br` lists missing translations.
- **Next step** button in the success banner after a challenge is accepted: it opens the next challenge, quiz or test in the path.
- The validator reports **content-standard warnings** (no "Things to know" section, a very short description, fewer than 3 hidden tests or 2 hints), and `--strict` makes them fail the run.

## [0.6.0] - 2026-10-04

### Changed

- **Tech Challenges is now Sphynx**, with a new logo: a geometric sphinx between code brackets. Like the sphinx of the legend, it asks questions you have to answer right.
  - The extension id is now `class-plugin.sphynx`, so VS Code installs it as a new extension. Uninstall Tech Challenges after installing Sphynx.
  - Settings are now `sphynx.*` (for example `sphynx.java.style`). Existing `techChallenges.*` settings are copied over automatically on first start.
  - Commands are under **Sphynx:** in the Command Palette, the sidebar is called Sphynx, and the release file is `sphynx-X.Y.Z.vsix`.
  - Student code is saved in `sphynx/`. An existing `tech-challenges/` folder keeps being used, so no code is lost.
  - Exam results files use the format `sphynx-exam-results`, and **Verify** still accepts files from Tech Challenges.
  - Solved-challenge progress, exam state and saved AI keys belong to the old extension id, so they start fresh.
  - The repository moved to [lleonardogr/sphinx-vscode](https://github.com/lleonardogr/sphinx-vscode). Old links redirect.

### Added

- **Quizzes**: question sets defined by a `quiz.json` (with a JSON schema), with four question types: multiple choice (one or several right answers), true or false, short answer, and "what does this code print?" (typed, or picked from options).
  - A **Quizzes** group in the sidebar for practice: check one answer or all of them, see the right answer and an explanation, and keep your best score.
  - **In exams**: a quiz can be an exam question (a built-in id or a private quiz folder). Answers are saved as you go and auto-submitted when time runs out. A quiz is submitted once without feedback, scored as points × quiz points earned ÷ total, and re-graded by **Verify Students' Exam Results**.
  - The validator compiles and runs every "what does this code print?" question, flags answers that don't match the real output, and can fill in empty answers.
  - Two built-in quizzes (Java Basics, Loops and Conditionals), and a warm-up quiz in the sample exam.
  - **Import** also imports quizzes.
  - Guide: [Quizzes](docs/quizzes.md).

## [0.5.0] - 2026-10-04

### Added

- **Import Challenges, Tests or Exams…**: a new button (⤓) at the top of the sidebar imports what a teacher shared, as a `.zip` or a folder.
  - Every folder with a `challenge.json` or an `exam.json` is found, checked, and copied into the extension's library, which loads automatically. No settings change is needed, and imports keep working after the zip is deleted.
  - Packages that contain `Solution*.java` files ask whether to remove them (students) or keep them (teachers).
  - Re-importing offers to replace the older version. Items whose id matches a built-in one are renamed with `-imported`. Unsafe zip paths are refused.
  - **Remove Imported Challenges, Tests or Exams…** takes them out again.

## [0.4.0] - 2026-10-04

### Added

- **Exams**: timed, graded sets of challenges, defined by an `exam.json` (with a JSON schema for autocomplete).
  - An **Exams** group in the sidebar, a countdown in the status bar, and the student's name in the results.
  - **Limited submissions** per question with **partial credit** (points × tests passed ÷ total). The best submission counts, and Run stays unlimited.
  - **Open** or **closed** mode. Closed exams hide hints and AI hints, and record integrity warnings: large pastes or AI completions, time spent outside VS Code, and an enabled GitHub Copilot.
  - When time is up (even if VS Code was closed), changed answers are submitted automatically, the exam is locked, and a **results file** is written.
  - **Verify Students' Exam Results (Teachers)** re-runs each saved answer and recomputes the score, flagging edited files.
  - Private questions can live inside the exam folder. A sample exam ships in `exams/sample-exam`.
  - Guide: [Exams](docs/exams.md).
- **Tests**: a new group of bigger challenges that mix several topics in one program, graded with scripted runs of whole sessions.
  - Three menu-driven console apps: **Calculator Menu** (Easy: variables, conditionals, loops), **Grade Book Menu** (Medium: adds a `List` and methods) and **Inventory Menu** (Hard: adds a `TreeMap` and strings).
  - A new optional `"skills"` field in `challenge.json` lists the topics a challenge combines, shown as badges in the panel and the sidebar tooltip.
  - Guide: [Tests: mixed challenges](docs/creating-challenges.md#tests-mixed-challenges).

## [0.3.0] - 2026-10-03

### Added

- One challenge per language construct, each enforced by a rule:
  - **Conditionals:** Weather Label (ternary `? :`, no `if`) and Days in a Month (switch expression with `case ... ->`).
  - **Loops:** Collatz Steps (`while`, with a hidden test whose values overflow an `int`), Sum Until Zero (`do-while`) and Above Average (for-each).

### Changed

- **All modern starters now read input the modern way, with `IO.readln()`** (plus `Integer.parseInt` / `Double.parseDouble`, and `split(" ")` for several values on one line) instead of `Scanner`. Challenge notes and hints show the modern call first, with the classic `Scanner` call in brackets. Classic starters still use `Scanner`, and both styles are still accepted.
- **Create New Challenge** writes modern templates that use `IO.readln()`, and the guide's example starter does too.

## [0.2.1] - 2026-10-03

### Changed

- New logo: code brackets around a mountain path with a flag at the peak. It's used for the extension icon (Extensions view and Marketplace), the Activity Bar icon, the problem panel tab and the README banner.

## [0.2.0] - 2026-10-03

### Added

- **Data Structures** topic: the Arrays topic is renamed and gains five challenges on `ArrayList` (To-Do List), `HashSet` (Unique Words), `HashMap` (Word Frequency), `EnumMap` (Weekly Study Hours) and a stack with `ArrayDeque` (Balanced Brackets).
- **Streams** topic: five Stream API challenges solved without loops: Even Squares (`filter`/`map`/`joining`), Stream Statistics (`summaryStatistics`, with a hidden `int` overflow test), Clean Up a Name List (`map`/`distinct`/`sorted`), Group Words by Length (`groupingBy`) and Top 3 Scorers (records, comparators, `limit`).

### Changed

- The "Arrays" topic is now "Data Structures". Progress is kept, because it's stored by challenge id.

## [0.1.0] - 2026-10-03

First release of **Tech Challenges**, starting with Java.

### Added

- **Custom** group: a challenge whose `challenge.json` has no `topic` appears in a Custom folder at the bottom of the sidebar. `topic` is now optional, and **Create New Challenge** offers "Custom (no topic)".
- Three example custom challenges in `custom/` (Word Counter, Grade Report, Caesar Cipher), shipped with the extension and validated in CI.
- Extension icon for the Extensions view and the Marketplace (the sidebar keeps the coffee-cup icon).
- Tech Challenges sidebar with 31 challenges across Variables, Conditionals, Loops, Arrays, Strings, Methods and OOP (classes, `toString`, encapsulation, inheritance, interfaces).
- Problem panel with the description, examples, requirements and hints revealed one at a time.
- Local compile-and-test runner (`javac`/`java`) with sample tests (Run) and hidden tests (Submit).
- **Run in Terminal**: run the program in an interactive terminal and type the input yourself.
- **Try your own input**: a custom-input box in the problem panel runs the program once with any input and shows its output, and compares it with the expected output when the input matches an example. Rules aren't checked and it doesn't count as an attempt. The input is remembered per challenge.
- Modern Java 25+ starter code by default (compact source files, `IO.println`), with a `techChallenges.java.style` setting for classic `public class Main` starter code. Both styles are always accepted, because only the output is checked.
- A JDK version check that offers to switch to classic style on JDK < 25, and a friendly compile hint when modern syntax is used on an older JDK.
- Feedback for compile errors (shown as editor diagnostics), wrong answers (expected vs. actual output), runtime exceptions and time limits.
- Code requirement rules (`mustContain` / `mustNotContain`) for practising specific syntax.
- Progress tracking in the tree view and status bar.
- `extraChallengePaths` setting for loading teacher-provided challenges without rebuilding.
- **AI hints** (optional, off by default): one hint at a time about the student's current code, without writing the solution. Providers: Ollama and LM Studio (local), Anthropic Claude and OpenAI-compatible APIs (your own key, stored in VS Code's secret storage), and VS Code language models. Hidden test inputs are never sent. Teachers can disable AI hints per challenge with `"aiHints": false`.
- **Challenge authoring tools**: a **Create New Challenge** command, a **Validate Challenges in a Folder** command (no Node.js needed, can fill in expected outputs), and a JSON schema with autocomplete for `challenge.json`.
- Guides: [Creating your own challenges](docs/creating-challenges.md) and [AI hints](docs/ai-hints.md).
- `scripts/validate-challenges.js` to check every starter and reference solution (modern and classic) and to generate expected outputs.
- CI on Linux, macOS and Windows (JDK 25) plus JDK 17 (classic style), and a tag-triggered release workflow that publishes the `.vsix`.
- Contribution workflow: [Conventional Commits](https://www.conventionalcommits.org), enforced by a `commit-msg` hook (enabled by `npm install`) and a **Conventional commits** CI check on pull requests; squash merges into a protected `main`.

[Unreleased]: https://github.com/lleonardogr/sphinx-vscode/compare/v1.9.8...HEAD
[1.9.8]: https://github.com/lleonardogr/sphinx-vscode/compare/v1.9.7...v1.9.8
[1.9.7]: https://github.com/lleonardogr/sphinx-vscode/compare/v1.9.6...v1.9.7
[1.9.6]: https://github.com/lleonardogr/sphinx-vscode/compare/v1.9.5...v1.9.6
[1.9.5]: https://github.com/lleonardogr/sphinx-vscode/compare/v1.9.4...v1.9.5
[1.9.4]: https://github.com/lleonardogr/sphinx-vscode/compare/v1.9.3...v1.9.4
[1.9.3]: https://github.com/lleonardogr/sphinx-vscode/compare/v1.9.2...v1.9.3
[1.9.2]: https://github.com/lleonardogr/sphinx-vscode/compare/v1.9.1...v1.9.2
[1.9.1]: https://github.com/lleonardogr/sphinx-vscode/compare/v1.9.0...v1.9.1
[1.9.0]: https://github.com/lleonardogr/sphinx-vscode/compare/v1.8.1...v1.9.0
[1.8.1]: https://github.com/lleonardogr/sphinx-vscode/compare/v1.8.0...v1.8.1
[1.8.0]: https://github.com/lleonardogr/sphinx-vscode/compare/v1.7.0...v1.8.0
[1.7.0]: https://github.com/lleonardogr/sphinx-vscode/compare/v1.6.1...v1.7.0
[1.6.1]: https://github.com/lleonardogr/sphinx-vscode/compare/v1.6.0...v1.6.1
[1.6.0]: https://github.com/lleonardogr/sphinx-vscode/compare/v1.5.0...v1.6.0
[1.5.0]: https://github.com/lleonardogr/sphinx-vscode/compare/v1.4.0...v1.5.0
[1.4.0]: https://github.com/lleonardogr/sphinx-vscode/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/lleonardogr/sphinx-vscode/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/lleonardogr/sphinx-vscode/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/lleonardogr/sphinx-vscode/compare/v1.0.2...v1.1.0
[1.0.2]: https://github.com/lleonardogr/sphinx-vscode/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/lleonardogr/sphinx-vscode/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/lleonardogr/sphinx-vscode/compare/v0.9.0...v1.0.0
[0.9.0]: https://github.com/lleonardogr/sphinx-vscode/compare/v0.8.0...v0.9.0
[0.8.0]: https://github.com/lleonardogr/sphinx-vscode/compare/v0.7.1...v0.8.0
[0.7.1]: https://github.com/lleonardogr/sphinx-vscode/compare/v0.7.0...v0.7.1
[0.7.0]: https://github.com/lleonardogr/sphinx-vscode/compare/v0.6.0...v0.7.0
[0.6.0]: https://github.com/lleonardogr/sphinx-vscode/compare/v0.5.0...v0.6.0
[0.5.0]: https://github.com/lleonardogr/sphinx-vscode/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/lleonardogr/sphinx-vscode/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/lleonardogr/sphinx-vscode/compare/v0.2.1...v0.3.0
[0.2.1]: https://github.com/lleonardogr/sphinx-vscode/compare/v0.2.0...v0.2.1
[0.2.0]: https://github.com/lleonardogr/sphinx-vscode/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/lleonardogr/sphinx-vscode/releases/tag/v0.1.0
