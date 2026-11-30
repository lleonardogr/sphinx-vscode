Console.WriteLine("=== Calculator ===");
Console.WriteLine("1. Add");
Console.WriteLine("2. Subtract");
Console.WriteLine("3. Multiply");
Console.WriteLine("4. Divide");
Console.WriteLine("0. Exit");
int operations = 0;
while (true)
{
    string option = Console.ReadLine().Trim();
    if (option == "0")
    {
        break;
    }
    if (option != "1" && option != "2" && option != "3" && option != "4")
    {
        Console.WriteLine("Invalid option");
        continue;
    }
    string[] parts = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
    int a = int.Parse(parts[0]);
    int b = int.Parse(parts[1]);
    if (option == "4" && b == 0)
    {
        Console.WriteLine("Cannot divide by zero");
        continue;
    }
    switch (option)
    {
        case "1": Console.WriteLine($"{a} + {b} = {a + b}"); break;
        case "2": Console.WriteLine($"{a} - {b} = {a - b}"); break;
        case "3": Console.WriteLine($"{a} * {b} = {a * b}"); break;
        default: Console.WriteLine($"{a} / {b} = {a / b}"); break;
    }
    operations++;
}
Console.WriteLine($"Operations: {operations}");
Console.WriteLine("Goodbye!");
