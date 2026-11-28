# Rectangle Class

Objects bundle **data** (fields) with **behaviour** (methods). Create a class `Rectangle` that can answer questions about itself.

The class needs:

- fields `int width` and `int height`, and a constructor `Rectangle(int width, int height)`
- `int Area()`: width × height
- `int Perimeter()`: 2 × (width + height)
- `bool IsSquare()`: `true` when width equals height

**Input**

- Line 1: the number of rectangles `n`
- Next `n` lines: `width height`

**Output**

For each rectangle:

```
Area: 12, Perimeter: 14, Square: false
```

**Things to know**

- Methods inside a class can use its fields without passing them as parameters.
- `readonly` fields can only be set in the constructor, so a rectangle never changes size.
- C# prints a `bool` as `True` or `False`; the code at the top turns it into `true` or `false`.
