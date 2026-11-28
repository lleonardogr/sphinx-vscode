string[] parts = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
long a = long.Parse(parts[0]);
long b = long.Parse(parts[1]);
long c = long.Parse(parts[2]);
if (a <= 0 || b <= 0 || c <= 0 || a >= b + c || b >= a + c || c >= a + b)
{
    Console.WriteLine("Not a triangle");
}
else if (a == b && b == c)
{
    Console.WriteLine("Equilateral");
}
else if (a == b || b == c || a == c)
{
    Console.WriteLine("Isosceles");
}
else
{
    Console.WriteLine("Scalene");
}
