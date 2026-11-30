# Ask Until Valid

A form asks for the user's age and keeps asking until the answer is valid. An age must be a whole number from `0` to `120`.

Complete `ParseAge`: it converts the text and **throws an `ArgumentException`** when the age is out of range. Then keep reading lines until one is valid:

```
Not a number: twenty
Out of range: 130
Age accepted: 25
```

**Input**

One answer per line. There is always a valid answer eventually; ignore any lines after it. Spaces around an answer are allowed.

**Output**

- `Not a number: text` when the line isn't a whole number (show the text without the spaces around it)
- `Out of range: age` when it is a number outside 0 to 120
- `Age accepted: age` for the first valid answer, and then stop

**Things to know**

- `throw new ArgumentException("message")` stops the method and sends the exception to whoever called it; `e.Message` reads the message back.
- `catch` blocks are tried in order. `int.Parse` throws `FormatException` (not a number) or `OverflowException` (too big for an `int`).
- `while (true)` with a `break` repeats until something tells it to stop.
