# Points as Records

A **record** is a short way to write a class that just holds data. This one line:

```csharp
record Point(int X, int Y);
```

gives you a constructor, the properties `X` and `Y`, and ready-made `ToString`, `Equals` (and `==`) and `GetHashCode`. Add two methods to the record, in braces instead of the `;`:

- `double DistanceTo(Point other)`: the straight-line distance between the two points
- `Point Translate(int dx, int dy)`: a **new** point moved by `dx` and `dy`

The code that reads the input is ready. For points `(1, 2)` and `(4, 6)` moved by `3 4` it prints:

```
A = Point { X = 1, Y = 2 }
B = Point { X = 4, Y = 6 }
Distance: 5.00
A moved = Point { X = 4, Y = 6 }
A moved equals B: True
```

**Input**

- Line 1: `x1 y1 x2 y2`
- Line 2: `dx dy`

**Things to know**

- A positional record, `record Point(int X, int Y);`, writes the constructor, the properties, `ToString`, `Equals` and `GetHashCode` for you. Two records with the same values are `==`.
- Records can't be changed after they're built. `p with { X = 5 }` makes a copy with one value changed.
- In a file with top-level statements, the record goes after the statements.
