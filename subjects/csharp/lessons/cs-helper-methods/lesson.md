## In short

Big problems get easier when each method does **one** job and has a clear name. One method can call another: `Lcm` calls `Gcd`, `Classify` calls `SumOfDivisors`. **Overloading** lets several methods share a name when their parameters differ; it works for methods in a class, not for local functions.

```csharp
Console.WriteLine(Lcm(4, 6));            // 12
Console.WriteLine(Shapes.Area(2.0));     // a circle
Console.WriteLine(Shapes.Area(2.0, 3.0)); // a rectangle

int Gcd(int a, int b) => b == 0 ? a : Gcd(b, a % b);
long Lcm(int a, int b) => (long)a / Gcd(a, b) * b;

static class Shapes
{
    public static double Area(double r) => Math.PI * r * r;
    public static double Area(double w, double h) => w * h;
}
```

**Watch out:** in top-level code, classes go **after** all the statements.

<!-- readings -->

## Coming from Java?

The same idea, in each language:

| Java | C# |
|---|---|
| overloaded methods next to `main` | overloads only inside a class: `static class Shapes { … }` |
| `static double area(double r)` | `public static double Area(double r)` |
| `Math.max`, `Math.PI` | `Math.Max`, `Math.PI` |
