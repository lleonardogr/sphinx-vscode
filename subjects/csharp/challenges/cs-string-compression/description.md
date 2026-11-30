# String Compression

Compress a text by replacing each run of repeated letters with the letter and how many times it repeats. `aaaabbbc` becomes `a4b3c1`.

Compression only helps when the result is **shorter**. If the compressed text is not shorter than the original, print the original instead: `abc` would become `a1b1c1`, so the answer is `abc`.

**Input**

One line with lowercase letters (1 to 1000 of them).

**Output**

The compressed text, or the original if compressing doesn't make it shorter.

**Things to know**

- A `StringBuilder` (`using System.Text;`) builds text piece by piece without copying it each time: `sb.Append(c).Append(count)`.
- `sb.Length` is its current length, and `sb.ToString()` gives the finished string.
- The last run has no "next letter" to end it: handle it after the loop, or loop one position past the end.
