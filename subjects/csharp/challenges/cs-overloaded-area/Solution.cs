int t = int.Parse(Console.ReadLine());
for (int i = 0; i < t; i++)
{
    string[] p = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
    double area = p[0] switch
    {
        "circle" => Shapes.Area(double.Parse(p[1])),
        "rectangle" => Shapes.Area(double.Parse(p[1]), double.Parse(p[2])),
        _ => Shapes.Area(double.Parse(p[1]), double.Parse(p[2]), double.Parse(p[3])),
    };
    Console.WriteLine($"Area of the {p[0]}: {area:F2}");
}

static class Shapes
{
    public static double Area(double radius)
    {
        return Math.PI * radius * radius;
    }

    public static double Area(double width, double height)
    {
        return width * height;
    }

    public static double Area(double a, double b, double c)
    {
        double s = (a + b + c) / 2;
        return Math.Sqrt(s * (s - a) * (s - b) * (s - c));
    }
}
