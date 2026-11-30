int month = int.Parse(Console.ReadLine());
int year = int.Parse(Console.ReadLine());
bool leap = (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;
int days = month switch
{
    1 or 3 or 5 or 7 or 8 or 10 or 12 => 31,
    4 or 6 or 9 or 11 => 30,
    2 => leap ? 29 : 28,
    _ => -1,
};
Console.WriteLine(days == -1 ? "Invalid month" : days.ToString());
