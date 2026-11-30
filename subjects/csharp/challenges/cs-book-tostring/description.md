# Book with ToString()

When you print an object, C# calls its `ToString()` method. By default that prints just the class name, `Book`. **Override** it to describe the object nicely.

Create a class `Book` with fields `title`, `author` and `year`, and override `ToString()` so that printing a book shows:

```
"Clean Code" by Robert Martin (2008)
```

Print each book by passing the object itself to `Console.WriteLine`.

**Input**

- Line 1: the number of books `n`
- Next `n` lines: `title;author;year` (separated by semicolons; titles and authors may contain spaces)

**Output**

One line per book in the format above.

**Things to know**

- Every C# class inherits `ToString()` from `object`. Replace it with `public override string ToString()`: the word `override` is required.
- `Console.WriteLine(book)` and `$"{book}"` call `ToString()` for you.
- A double quote inside a string is written `\"`.
