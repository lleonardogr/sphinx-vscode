var hours = new Dictionary<Day, int>();
int n = int.Parse(Console.ReadLine());
for (int i = 0; i < n; i++)
{
    string[] p = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
    Day day = Enum.Parse<Day>(p[0]);
    // TODO: some int.Parse(p[1]) horas a esse dia
}

// TODO: imprima os sete dias na ordem da semana, e depois Busiest:

enum Day { MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY }
