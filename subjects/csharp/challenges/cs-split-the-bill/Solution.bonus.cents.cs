string[] amount = Console.ReadLine().Trim().Split('.');
long cents = long.Parse(amount[0]) * 100 + long.Parse(amount[1]);
int people = int.Parse(Console.ReadLine());
int tip = int.Parse(Console.ReadLine());
long withTip = cents * (100 + tip);          // in hundredths of a cent
long divisor = 100L * people;
long each = (withTip + divisor - 1) / divisor;
Console.WriteLine($"Each person pays: {each / 100}.{each % 100:D2}");
