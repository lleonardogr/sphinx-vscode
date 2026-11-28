# Recursive Palindrome

A **palindrome** reads the same forwards and backwards. Ignoring case, spaces and punctuation, `A man, a plan, a canal: Panama!` is one.

The code at the top already cleans the text (lowercase, letters and digits only). Write `IsPalindrome` **recursively**:

- a text with 0 or 1 characters is a palindrome
- if its first and last characters differ, it isn't
- otherwise, it is a palindrome when the part **between** them is

**Input**

One line of text with at least one letter or digit.

**Output**

`"Racecar" is a palindrome` or `"hello" is not a palindrome`, with the line as it was typed (without the spaces around it).

**Things to know**

- `text[0]` is the first character and `text[^1]` the last (`^1` counts from the end).
- `text[1..^1]` is a range: from position 1 up to, but not including, the last character. It makes a new, shorter string.
- Three cases, in order: too short to fail, ends that differ, and the recursive call on the middle.
