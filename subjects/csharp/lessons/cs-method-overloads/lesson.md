## In short

**Overloading** means several methods with the same name and different parameters; C# picks one by the arguments. Local functions can't be overloaded, so put the overloads in a class. A `static class` holds methods you call on the class itself: `Shapes.Area(2.0)`. In top-level code, the class goes after the statements.

<!-- readings -->

## 1. Overloading in a class

```csharp
Console.WriteLine($"{Shapes.Area(1.0):F2}");
Console.WriteLine(Shapes.Area(2.0, 3.0));
Console.WriteLine(Shapes.Area(3.0, 4.0, 5.0));

static class Shapes
{
    public static double Area(double radius) => Math.PI * radius * radius;
    public static double Area(double width, double height) => width * height;
    public static double Area(double a, double b, double c)
    {
        double s = (a + b + c) / 2;
        return Math.Sqrt(s * (s - a) * (s - b) * (s - c));
    }
}
```

🧪 **Try it:** add a fourth `Area` for a square that takes an `int` side, and call `Shapes.Area(3)`: which one runs?

## Practice

- Overloaded Area()
