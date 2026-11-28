int n = int.Parse(Console.ReadLine());
double total = 0;
for (int i = 0; i < n; i++)
{
    string[] p = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
    // TODO: crie um Circle, Square ou Triangle a partir de p, imprima o nome e a área, e some ao total
}
Console.WriteLine($"Total area: {total:F2}");

abstract class Shape
{
    public abstract string Name();
    public abstract double Area();
}

// Exemplo: uma forma completa.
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

// TODO: class Square : Shape e class Triangle : Shape
