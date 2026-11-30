string[] parts = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
double width = double.Parse(parts[0]);
double height = double.Parse(parts[1]);
Console.WriteLine($"Area: {width * height:F2}");
Console.WriteLine($"Perimeter: {2 * (width + height):F2}");
