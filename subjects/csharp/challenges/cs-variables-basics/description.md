# Greeting with Variables

Read a person's **name** and **age**, store them in variables, and print a greeting.

**Input**

- Line 1: a name (a single word)
- Line 2: an age (a whole number)

**Output**

```
Hello, <name>!
Next year you will be <age + 1> years old.
```

**Things to know**

- A `string` variable holds text, an `int` variable holds a whole number.
- `Console.ReadLine()` reads one line as a `string`, and `int.Parse(text)` turns text like `"36"` into an `int`.
- An interpolated string, `$"Hello, {name}!"`, puts values inside the text.
