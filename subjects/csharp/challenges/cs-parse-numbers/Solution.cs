string[] values = Console.ReadLine().Trim().Split(' ');
long sum = 0;
int valid = 0;
foreach (string value in values)
{
    try
    {
        sum += int.Parse(value);
        valid++;
    }
    catch (FormatException)
    {
        Console.WriteLine($"Skipped: {value}");
    }
    catch (OverflowException)
    {
        Console.WriteLine($"Skipped: {value}");
    }
}
Console.WriteLine($"Valid numbers: {valid}");
Console.WriteLine($"Sum: {sum}");
