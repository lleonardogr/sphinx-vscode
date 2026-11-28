string[] parts = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
int a = int.Parse(parts[0]);
int b = int.Parse(parts[1]);
int c = int.Parse(parts[2]);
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
