var players = Console.ReadLine().Trim().Split(' ')
    .Select(entry => entry.Split(':'))
    .Select(p => new Player(p[0], int.Parse(p[1])));

// TODO: print the top 3 players

record Player(string Name, int Score);
