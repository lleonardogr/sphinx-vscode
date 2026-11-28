var players = Console.ReadLine().Trim().Split(' ')
    .Select(entry => entry.Split(':'))
    .Select(p => new Player(p[0], int.Parse(p[1])));

// TODO: imprima os 3 primeiros jogadores

record Player(string Name, int Score);
