var people = new List<Person>();
foreach (string entry in Console.ReadLine().Trim().Split(' '))
{
    string[] p = entry.Split(':');
    people.Add(new Person(p[0], int.Parse(p[1])));
}

// TODO: imprima "By age:" e as pessoas pela idade, depois "By name length:" e os nomes pelo tamanho

record Person(string Name, int Age);
