int n = int.Parse(Console.ReadLine());
for (int i = 0; i < n; i++)
{
    string[] p = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
    var r = new Rectangle(int.Parse(p[0]), int.Parse(p[1]));
    // O C# imprime um bool como True ou False; a saída quer true ou false.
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

    // TODO: Area, Perimeter e IsSquare
    public int Area() => 0;
    public int Perimeter() => 0;
    public bool IsSquare() => false;
}
