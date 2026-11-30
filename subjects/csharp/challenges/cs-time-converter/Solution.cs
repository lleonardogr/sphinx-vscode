int seconds = int.Parse(Console.ReadLine());
int hours = seconds / 3600;
int rest = seconds % 3600;
Console.WriteLine($"Hours: {hours}");
Console.WriteLine($"Minutes: {rest / 60}");
Console.WriteLine($"Seconds: {rest % 60}");
