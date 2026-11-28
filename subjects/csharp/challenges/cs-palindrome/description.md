# Palindrome Check

A **palindrome** is a word that reads the same forwards and backwards, like `level`, `noon` or `Racecar`. Read a word and check whether it is one. Ignore uppercase and lowercase differences: `Racecar` counts, because `racecar` reversed is still `racecar`.

**Input**

A single word.

**Output**

`Palindrome` or `Not a palindrome`.

**Things to know**

- `word.ToLower()` makes the comparison ignore case.
- Two indexes that walk towards each other compare the first letter with the last, the second with the second to last, and so on.
- Strings are compared by their letters with `==` in C#.
