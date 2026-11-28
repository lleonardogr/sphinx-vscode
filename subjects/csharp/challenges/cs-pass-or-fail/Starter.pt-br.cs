var students = Console.ReadLine().Trim().Split(' ')
    .Select(entry => entry.Split(':'))
    .Select(p => new Student(p[0], int.Parse(p[1])))
    .ToList();

// TODO: divida com ToLookup e imprima as três linhas

record Student(string Name, int Score);
