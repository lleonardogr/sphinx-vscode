int count = 0;
int sum = 0;
int number;
do
{
    number = int.Parse(Console.ReadLine());
    if (number != 0)
    {
        count++;
        sum += number;
    }
} while (number != 0);
Console.WriteLine($"Count: {count}");
Console.WriteLine($"Sum: {sum}");
