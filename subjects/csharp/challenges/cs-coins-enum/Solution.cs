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
int total = 0;
foreach (Coin coin in Enum.GetValues<Coin>())
{
    if (counts.TryGetValue(coin, out int count))
    {
        Console.WriteLine($"{coin} x{count}");
        total += (int)coin * count;
    }
}
Console.WriteLine($"Total: {total} cents");

enum Coin { PENNY = 1, NICKEL = 5, DIME = 10, QUARTER = 25 }
