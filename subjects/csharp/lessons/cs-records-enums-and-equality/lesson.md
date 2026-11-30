## In short

A **record** is a class for data: `record Point(int X, int Y);` writes the constructor, properties, `ToString`, and **value equality** (two points with the same X and Y are `==`). An **enum** names a fixed set of values, each a number underneath. Plain classes compare by **reference**: two separate objects are different unless you override `Equals` and `GetHashCode`.

```csharp
var a = new Point(1, 2);
var b = a with { Y = 5 };          // a copy with one change
Console.WriteLine(a == new Point(1, 2));   // True
Console.WriteLine(b);                      // Point { X = 1, Y = 5 }
Coin c = Coin.Dime;
Console.WriteLine((int)c);                 // 10

record Point(int X, int Y);
enum Coin { Penny = 1, Nickel = 5, Dime = 10 }
```

**Watch out:** a type used as a `HashSet` value or `Dictionary` key needs `Equals` and `GetHashCode` that agree.

<!-- readings -->

## Coming from Java?

The same idea, in each language:

| Java | C# |
|---|---|
| `record Point(int x, int y) {}` prints `Point[x=1, y=2]` | `record Point(int X, int Y);` prints `Point { X = 1, Y = 2 }` |
| `p.equals(q)` for records | `p == q` compares the values |
| enums with fields and constructors | enums are named numbers: `Dime = 10` |
| `equals` / `hashCode`, `Objects.hash(x, y)` | `Equals` / `GetHashCode`, `HashCode.Combine(x, y)` |
| no user-defined value types | `struct`: copied on assignment |
