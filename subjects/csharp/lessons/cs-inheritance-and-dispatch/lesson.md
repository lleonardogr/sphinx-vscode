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

## 1. Inheritance and virtual methods

```csharp
Animal a = new Dog("Rex");
Console.WriteLine(a.Describe());

class Animal
{
    public string Name { get; }
    public Animal(string name) => Name = name;
    public virtual string Sound() => "...";
    public string Describe() => $"{Name} says {Sound()}";
}

class Dog : Animal
{
    public Dog(string name) : base(name) { }
    public override string Sound() => "Woof";
}
```

🧪 **Try it:** remove `virtual` from `Sound` and read the error. Then add a `Cat` with its own `Sound`.

An abstract class can supply a working method that calls an abstract one. Predict the printed fare, then add a second ticket type.

```csharp
Ticket ticket = new HalfFare();
Console.WriteLine(ticket.Label());

abstract class Ticket {
    public abstract int Price();
    public string Label() => "$" + Price();
}
class HalfFare : Ticket {
    public override int Price() => 5;
}
```

## Practice

- Shapes (Inheritance)
