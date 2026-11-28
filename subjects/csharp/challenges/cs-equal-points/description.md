# Equal Points (Equals and GetHashCode)

`HashSet` and `Dictionary` decide whether two objects are "the same" with `Equals` and `GetHashCode`. The class `Point` doesn't override them yet, so two points with the same coordinates count as **different**, and the program below gives wrong answers.

Override both methods so that points with the same `x` and `y` are equal. The code that reads the input is ready; for the points `(1, 2) (3, 4) (1, 2) (0, 0) (1, 2)` it should print:

```
Points read: 5
Unique points: 3
Most repeated: (1, 2) x3
Contains (0, 0): true
```

**Input**

- Line 1: `n` (1 to 1000)
- Then `n` lines with two integers `x y`

**Things to know**

- `public override bool Equals(object obj)` says when two objects are equal; `obj is Point other` checks the type and gives you a `Point` to compare.
- `public override int GetHashCode()` must give the same number for equal objects: `HashCode.Combine(x, y)`.
- Override **both**: a `HashSet` looks at the hash code first and only then calls `Equals`.
- A `record` would write them for you; here write them yourself.
