var hours = new Dictionary<Day, int>();
int n = int.Parse(Console.ReadLine());
for (int i = 0; i < n; i++)
{
    string[] p = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
    Day day = Enum.Parse<Day>(p[0]);
    // TODO: add int.Parse(p[1]) hours to that day
}

// TODO: print the seven days in week order, then Busiest:

enum Day { MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY }
