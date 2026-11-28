while (true)
{
    string text = Console.ReadLine().Trim();
    try
    {
        int age = ParseAge(text);
        Console.WriteLine($"Age accepted: {age}");
        break;
    }
    catch (Exception e) when (e is FormatException or OverflowException)
    {
        Console.WriteLine($"Not a number: {text}");
    }
    catch (ArgumentException e)
    {
        Console.WriteLine(e.Message);
    }
}

int ParseAge(string text)
{
    int age = int.Parse(text);
    if (age < 0 || age > 120)
    {
        throw new ArgumentException($"Out of range: {age}");
    }
    return age;
}
