# Overloaded Area()

C# lets several methods share a name as long as their **parameters** are different. This is called **overloading**. It works for methods inside a class (local functions in top-level code can't share a name), so the starter has a `static class Shapes`. Fill in its three methods called `Area`:

| Call | Shape | Formula |
|------|-------|---------|
| `Area(radius)` | circle | `π × r²` |
| `Area(width, height)` | rectangle | `width × height` |
| `Area(a, b, c)` | triangle with sides `a`, `b`, `c` | Heron's formula (below) |

The code that reads the input is ready: it reads shapes and calls `Shapes.Area` with one, two or three numbers.

**Input**

- Line 1: `t`, the number of shapes
- Then `t` lines: `circle r`, `rectangle w h` or `triangle a b c` (always valid)

**Output**

`Area of the circle: 12.57`, with two decimal places.

**Things to know**

- C# picks which `Area` to run by the number (and types) of the arguments.
- `static` methods belong to the class itself: call them as `Shapes.Area(2.0)`, with no object.
- **Heron's formula:** with `s = (a + b + c) / 2`, the area is `√(s × (s − a) × (s − b) × (s − c))`. `Math.Sqrt` gives the square root and `Math.PI` is π.
