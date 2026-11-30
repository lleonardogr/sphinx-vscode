string[] p = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
int start = int.Parse(p[0]);
int end = int.Parse(p[1]);
int step = int.Parse(p[2]);
for (int c = start; c <= end; c += step)
{
    Console.WriteLine($"{c} C = {ToFahrenheit(c):F1} F");
}

double ToFahrenheit(double celsius)
{
    return celsius * 9 / 5 + 32;
}
