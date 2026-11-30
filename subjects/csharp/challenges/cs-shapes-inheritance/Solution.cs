int n = int.Parse(Console.ReadLine());
double total = 0;
for (int i = 0; i < n; i++)
{
    string[] p = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
    Shape shape = p[0] switch
    {
        "circle" => new Circle(double.Parse(p[1])),
        "square" => new Square(double.Parse(p[1])),
        _ => new Triangle(double.Parse(p[1]), double.Parse(p[2])),
    };
    Console.WriteLine($"{shape.Name()}: {shape.Area():F2}");
    total += shape.Area();
}
Console.WriteLine($"Total area: {total:F2}");

abstract class Shape
{
    public abstract string Name();
    public abstract double Area();
}

// Example: a complete shape.
class Circle : Shape
{
    private readonly double radius;

    public Circle(double radius)
    {
        this.radius = radius;
    }

    public override string Name() => "Circle";
    public override double Area() => Math.PI * radius * radius;
}

class Square : Shape
{
    private readonly double side;

    public Square(double side)
    {
        this.side = side;
    }

    public override string Name() => "Square";
    public override double Area() => side * side;
}

class Triangle : Shape
{
    private readonly double b;
    private readonly double height;

    public Triangle(double b, double height)
    {
        this.b = b;
        this.height = height;
    }

    public override string Name() => "Triangle";
    public override double Area() => b * height / 2;
}
