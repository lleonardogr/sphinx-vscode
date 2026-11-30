string[] items = Console.ReadLine().Trim().Split(' ');
string squares = string.Join(" ", items.Select(int.Parse).Where(n => n % 2 == 0).Select(n => n * n));
Console.WriteLine(squares == "" ? "(none)" : squares);
