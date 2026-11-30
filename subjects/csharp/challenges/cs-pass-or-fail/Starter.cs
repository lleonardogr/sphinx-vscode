var students = Console.ReadLine().Trim().Split(' ')
    .Select(entry => entry.Split(':'))
    .Select(p => new Student(p[0], int.Parse(p[1])))
    .ToList();

// TODO: split them with ToLookup and print the three lines

record Student(string Name, int Score);
