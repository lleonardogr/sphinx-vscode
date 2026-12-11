## In short

A variable of the base type can hold any subclass, and calls run the subclass's version: one loop handles circles, squares and triangles alike. An `abstract` class can't be created with `new`; its `abstract` members have no body, and every subclass must `override` them. The slides follow one call.

<!-- readings -->

![A Shape variable holding a Circle runs Circle.Area; holding a Square it runs Square.Area; so one loop handles every kind of shape](polymorphism-steps.svg)

## 1. Polymorphism and abstraction

```csharp
Shape[] shapes = { new Circle(1), new Square(2), new Circle(0.5) };
double total = 0;
foreach (Shape s in shapes)
{
    Console.WriteLine($"{s.Name}: {s.Area():F2}");
    total += s.Area();
}
Console.WriteLine($"total: {total:F2}");

abstract class Shape
{
    public abstract string Name { get; }
    public abstract double Area();
}

class Circle(double radius) : Shape
{
    public override string Name => "Circle";
    public override double Area() => Math.PI * radius * radius;
}

class Square(double side) : Shape
{
    public override string Name => "Square";
    public override double Area() => side * side;
}
```

🧪 **Try it:** add `new Shape()` to the array and read the error. Then add a `Triangle(double b, double h)`.

## Practice

- Payroll (Polymorphism)
