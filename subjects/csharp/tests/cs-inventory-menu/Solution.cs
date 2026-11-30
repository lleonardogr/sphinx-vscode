var stock = new SortedDictionary<string, int>(StringComparer.Ordinal);
Console.WriteLine("=== Inventory ===");
Console.WriteLine("1. Add stock");
Console.WriteLine("2. Sell");
Console.WriteLine("3. Show inventory");
Console.WriteLine("4. Search");
Console.WriteLine("0. Exit");
while (true)
{
    string option = Console.ReadLine().Trim();
    if (option == "0")
    {
        break;
    }
    if (option == "1" || option == "2")
    {
        string[] parts = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
        string product = parts[0].ToLower();
        int quantity = int.Parse(parts[1]);
        if (quantity <= 0)
        {
            Console.WriteLine("Invalid quantity");
        }
        else if (option == "1")
        {
            stock[product] = stock.GetValueOrDefault(product) + quantity;
            Console.WriteLine($"{product}: {stock[product]}");
        }
        else
        {
            Sell(product, quantity);
        }
    }
    else if (option == "3")
    {
        if (stock.Count == 0)
        {
            Console.WriteLine("Inventory is empty");
        }
        else
        {
            int total = 0;
            foreach (var (product, quantity) in stock)
            {
                Console.WriteLine($"{product}: {quantity}");
                total += quantity;
            }
            Console.WriteLine($"Total units: {total}");
        }
    }
    else if (option == "4")
    {
        string text = Console.ReadLine().Trim().ToLower();
        bool any = false;
        foreach (var (product, quantity) in stock)
        {
            if (product.Contains(text))
            {
                Console.WriteLine($"{product}: {quantity}");
                any = true;
            }
        }
        if (!any) Console.WriteLine("No matches");
    }
    else
    {
        Console.WriteLine("Invalid option");
    }
}
Console.WriteLine("Goodbye!");

void Sell(string product, int quantity)
{
    if (!stock.TryGetValue(product, out int current))
    {
        Console.WriteLine($"{product} not found");
    }
    else if (quantity > current)
    {
        Console.WriteLine($"Not enough {product} (only {current} left)");
    }
    else
    {
        int left = current - quantity;
        if (left == 0)
        {
            stock.Remove(product);
        }
        else
        {
            stock[product] = left;
        }
        Console.WriteLine($"Sold {quantity} {product}, {left} left");
    }
}
