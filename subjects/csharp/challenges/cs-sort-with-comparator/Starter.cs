var people = new List<Person>();
foreach (string entry in Console.ReadLine().Trim().Split(' '))
{
    string[] p = entry.Split(':');
    people.Add(new Person(p[0], int.Parse(p[1])));
}

// TODO: print "By age:" and the people by age, then "By name length:" and the names by length

record Person(string Name, int Age);
