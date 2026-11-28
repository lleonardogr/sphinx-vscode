int n = int.Parse(Console.ReadLine());
var points = new List<Point>();
for (int i = 0; i < n; i++)
{
    string[] p = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
    points.Add(new Point(int.Parse(p[0]), int.Parse(p[1])));
}
var unique = new HashSet<Point>(points);
var counts = new Dictionary<Point, int>();
foreach (Point p in points)
{
    counts[p] = counts.GetValueOrDefault(p) + 1;
}
Point most = points[0];
foreach (Point p in points)
{
    if (counts[p] > counts[most]) most = p;
}
Console.WriteLine($"Points read: {n}");
Console.WriteLine($"Unique points: {unique.Count}");
Console.WriteLine($"Most repeated: {most} x{counts[most]}");
Console.WriteLine($"Contains (0, 0): {(unique.Contains(new Point(0, 0)) ? "true" : "false")}");

class Point
{
    private readonly int x;
    private readonly int y;

    public Point(int x, int y)
    {
        this.x = x;
        this.y = y;
    }

    public override string ToString() => $"({x}, {y})";

    public override bool Equals(object obj)
    {
        return obj is Point other && x == other.x && y == other.y;
    }

    public override int GetHashCode() => HashCode.Combine(x, y);
}
