## In short

A **positional record**, `record Point(int X, int Y);`, is a whole class in one line: constructor, read-only properties, a readable `ToString`, and equality by value. Records don't change after they're built; `with` makes a copy with some values replaced. Add methods in braces.

For a plain class, `==` asks "the same object?". Override `Equals(object)` and `GetHashCode()` to compare by value, so `HashSet` and `Dictionary` treat equal objects as one; `HashCode.Combine(x, y)` builds the hash. Records do this for you. A `struct` is a **value type**: assigning it copies the whole value, so there's no shared object at all.

<!-- readings -->

![Two class objects with the same values are not equal, the same object is, and two records with the same values are equal](equality-steps.svg)

## 1. Records

```csharp
var a = new Point(1, 2);
var b = new Point(4, 6);
Console.WriteLine(a);
Console.WriteLine($"distance: {a.DistanceTo(b)}");
var moved = a with { X = 4, Y = 6 };
Console.WriteLine(moved == b);

record Point(int X, int Y)
{
    public double DistanceTo(Point other) => Math.Sqrt(Math.Pow(other.X - X, 2) + Math.Pow(other.Y - Y, 2));
}
```

🧪 **Try it:** try `a.X = 10;` and read the error. Then put two equal points in a `HashSet<Point>` and print its `Count`.

## Practice

- Points as Records
- Equal Points (Equals and GetHashCode)
