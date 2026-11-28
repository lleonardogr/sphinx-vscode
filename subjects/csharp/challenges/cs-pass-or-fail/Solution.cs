var students = Console.ReadLine().Trim().Split(' ')
    .Select(entry => entry.Split(':'))
    .Select(p => new Student(p[0], int.Parse(p[1])))
    .ToList();
var groups = students.ToLookup(s => s.Score >= 60);
Console.WriteLine($"Passed ({groups[true].Count()}): {Names(groups[true])}");
Console.WriteLine($"Failed ({groups[false].Count()}): {Names(groups[false])}");
Console.WriteLine($"Average: {students.Average(s => (decimal)s.Score):F1}");

string Names(IEnumerable<Student> group) => group.Any() ? string.Join(", ", group.Select(s => s.Name)) : "none";

record Student(string Name, int Score);
