var people = new List<Person>();
foreach (string entry in Console.ReadLine().Trim().Split(' '))
{
    string[] p = entry.Split(':');
    people.Add(new Person(p[0], int.Parse(p[1])));
}
Console.WriteLine("By age:");
foreach (Person p in people.OrderBy(p => p.Age).ThenBy(p => p.Name))
{
    Console.WriteLine($"  {p.Age} {p.Name}");
}
Console.WriteLine("By name length:");
foreach (Person p in people.OrderByDescending(p => p.Name.Length).ThenBy(p => p.Name))
{
    Console.WriteLine($"  {p.Name}");
}

record Person(string Name, int Age);
