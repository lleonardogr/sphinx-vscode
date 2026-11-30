string[] names = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
var counts = new Dictionary<Coin, int>();
foreach (string name in names)
{
    // Enum.TryParse would also accept numbers like "5", so compare with each coin's name.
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

// TODO: print each coin that appeared, in the enum's order, with its count, then the total in cents

enum Coin { PENNY, NICKEL, DIME, QUARTER }   // TODO: give each coin its value in cents
