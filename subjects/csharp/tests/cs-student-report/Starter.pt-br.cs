int n = int.Parse(Console.ReadLine());
var grades = Enumerable.Range(0, n)
    .Select(_ => Console.ReadLine().Trim().Split(' '))
    .Select(p => new Grade(p[0], p[1], int.Parse(p[2])))
    .ToList();

// TODO: imprima as quatro partes do relatório

record Grade(string Student, string Course, int Score);
