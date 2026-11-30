var players = Console.ReadLine().Trim().Split(' ')
    .Select(entry => entry.Split(':'))
    .Select(p => new Player(p[0], int.Parse(p[1])));
var lines = players
    .OrderByDescending(p => p.Score)
    .ThenBy(p => p.Name)
    .Take(3)
    .Select((p, i) => $"{i + 1}. {p.Name} ({p.Score})");
Console.WriteLine(string.Join("\n", lines));

record Player(string Name, int Score);
