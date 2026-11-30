int n = int.Parse(Console.ReadLine());
double total = 0;
for (int i = 0; i < n; i++)
{
    string[] p = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
    // TODO: create a Circle, Square or Triangle from p, print its name and area, and add it to the total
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

// TODO: class Square : Shape and class Triangle : Shape
