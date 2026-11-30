string[] items = Console.ReadLine().Trim().Split(' ');
var names = items
    .Select(name => name[..1].ToUpper() + name[1..].ToLower())
    .Distinct()
    .Order();
Console.WriteLine(string.Join(", ", names));
