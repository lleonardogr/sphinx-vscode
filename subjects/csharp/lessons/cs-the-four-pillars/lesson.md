## In short

- **Encapsulation:** keep data `private` and change it only through methods that enforce the rules.
- **Inheritance:** `class Square : Shape` reuses and extends a base class.
- **Polymorphism:** a `Shape` variable can hold any shape, and calling `Area()` runs the right version.
- **Abstraction:** an `abstract` class says *what* every subclass can do, not *how*.

```csharp
Shape[] shapes = { new Circle(1), new Square(2) };
foreach (Shape s in shapes) Console.WriteLine($"{s.Name}: {s.Area():F2}");

abstract class Shape
{
    public abstract string Name { get; }
    public abstract double Area();
}
class Circle(double r) : Shape
{
    public override string Name => "Circle";
    public override double Area() => Math.PI * r * r;
}
class Square(double side) : Shape
{
    public override string Name => "Square";
    public override double Area() => side * side;
}
```

**Watch out:** C# methods can only be overridden when the base marks them `virtual` or `abstract`.

<!-- readings -->

## Coming from Java?

The same idea, in each language:

| Java | C# |
|---|---|
| `class Square extends Shape` | `class Square : Shape` |
| `super(name)` | `: base(name)` |
| every method can be overridden | only `virtual` or `abstract` ones, with `override` |
| `final` class / method | `sealed` |
| `protected` | `protected` (only subclasses, not the package) |
