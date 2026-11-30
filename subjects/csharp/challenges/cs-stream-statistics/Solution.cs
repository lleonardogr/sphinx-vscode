string[] items = Console.ReadLine().Trim().Split(' ');
var numbers = items.Select(int.Parse).ToList();
Console.WriteLine($"Count: {numbers.Count}");
Console.WriteLine($"Sum: {numbers.Sum(n => (long)n)}");
Console.WriteLine($"Min: {numbers.Min()}");
Console.WriteLine($"Max: {numbers.Max()}");
Console.WriteLine($"Average: {numbers.Average(n => (decimal)n):F2}");
