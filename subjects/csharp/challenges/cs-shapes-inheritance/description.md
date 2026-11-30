# Shapes (Inheritance)

With **inheritance**, several classes share a common parent. The `abstract` class `Shape` says that every shape has a `Name()` and an `Area()`, but leaves each subclass to decide how to calculate them.

`Shape` and an example subclass, `Circle`, are already written. Add:

- `class Square : Shape`: built from one side, area = side × side
- `class Triangle : Shape`: built from base and height, area = base × height / 2

Then finish the code at the top. Because every object is a `Shape`, the same line of code can print any of them. This is called **polymorphism**.

**Input**

- Line 1: the number of shapes `n`
- Next `n` lines: `circle <radius>`, `square <side>` or `triangle <base> <height>`

**Output**

One line per shape with its area (2 decimals), then the total of the exact areas:

```
Circle: 12.57
Square: 9.00
Total area: 21.57
```

**Things to know**

- `class Square : Shape` inherits from `Shape` (Java writes `extends`).
- An `abstract` method has no body; each subclass must write it with `override`.
- A `Shape` variable can hold any subclass, and calling `shape.Area()` runs the subclass's version: that's polymorphism.
