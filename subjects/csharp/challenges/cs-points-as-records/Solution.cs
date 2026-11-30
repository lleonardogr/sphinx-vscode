string[] p = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
string[] d = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
var a = new Point(int.Parse(p[0]), int.Parse(p[1]));
var b = new Point(int.Parse(p[2]), int.Parse(p[3]));
Point moved = a.Translate(int.Parse(d[0]), int.Parse(d[1]));
Console.WriteLine($"A = {a}");
Console.WriteLine($"B = {b}");
Console.WriteLine($"Distance: {a.DistanceTo(b):F2}");
Console.WriteLine($"A moved = {moved}");
Console.WriteLine($"A moved equals B: {moved == b}");

record Point(int X, int Y)
{
    public double DistanceTo(Point other)
    {
        int dx = other.X - X;
        int dy = other.Y - Y;
        return Math.Sqrt(dx * dx + dy * dy);
    }

    public Point Translate(int dx, int dy) => new Point(X + dx, Y + dy);
}
