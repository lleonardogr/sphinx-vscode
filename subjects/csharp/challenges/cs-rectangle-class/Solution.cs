int n = int.Parse(Console.ReadLine());
for (int i = 0; i < n; i++)
{
    string[] p = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
    var r = new Rectangle(int.Parse(p[0]), int.Parse(p[1]));
    // C# prints a bool as True or False; the output wants true or false.
    Console.WriteLine($"Area: {r.Area()}, Perimeter: {r.Perimeter()}, Square: {(r.IsSquare() ? "true" : "false")}");
}

class Rectangle
{
    private readonly int width;
    private readonly int height;

    public Rectangle(int width, int height)
    {
        this.width = width;
        this.height = height;
    }

    public int Area() => width * height;
    public int Perimeter() => 2 * (width + height);
    public bool IsSquare() => width == height;
}
