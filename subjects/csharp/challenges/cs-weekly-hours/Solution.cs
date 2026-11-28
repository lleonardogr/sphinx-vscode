var hours = new Dictionary<Day, int>();
foreach (Day day in Enum.GetValues<Day>())
{
    hours[day] = 0;
}
int n = int.Parse(Console.ReadLine());
for (int i = 0; i < n; i++)
{
    string[] p = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
    Day day = Enum.Parse<Day>(p[0]);
    hours[day] += int.Parse(p[1]);
}
Day busiest = Day.MONDAY;
foreach (Day day in Enum.GetValues<Day>())
{
    Console.WriteLine($"{day}: {hours[day]}");
    if (hours[day] > hours[busiest])
    {
        busiest = day;
    }
}
Console.WriteLine($"Busiest: {busiest}");

enum Day { MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY }
