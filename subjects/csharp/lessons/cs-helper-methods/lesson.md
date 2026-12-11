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

![Lcm(4, 6) calls Gcd(4, 6), which returns 2, and Lcm uses it to return 4 / 2 * 6 = 12](helper-calls-steps.svg)

## 1. Methods that call methods

```csharp
Console.WriteLine($"GCD = {Gcd(12, 18)}, LCM = {Lcm(12, 18)}");

int Gcd(int a, int b)
{
    while (b != 0)
    {
        int r = a % b;
        a = b;
        b = r;
    }
    return a;
}

long Lcm(int a, int b) => (long)a / Gcd(a, b) * b;
```

🧪 **Try it:** try two big numbers, like 2000000000 and 1999999999. What would go wrong without `(long)`?

## Practice

- GCD and LCM
- Perfect Numbers
