string[] names = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
var counts = new Dictionary<Coin, int>();
foreach (string name in names)
{
    // O Enum.TryParse também aceitaria números como "5", então compare com o nome de cada moeda.
    Coin? found = null;
    foreach (Coin coin in Enum.GetValues<Coin>())
    {
        if (string.Equals(coin.ToString(), name, StringComparison.OrdinalIgnoreCase)) found = coin;
    }
    if (found == null)
    {
        Console.WriteLine($"Unknown coin: {name}");
    }
    else
    {
        counts[found.Value] = counts.GetValueOrDefault(found.Value) + 1;
    }
}

// TODO: imprima cada moeda que apareceu, na ordem do enum, com a contagem, e depois o total em centavos

enum Coin { PENNY, NICKEL, DIME, QUARTER }   // TODO: dê a cada moeda seu valor em centavos
