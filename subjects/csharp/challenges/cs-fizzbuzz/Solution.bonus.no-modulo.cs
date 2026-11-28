int n = int.Parse(Console.ReadLine());
int three = 0;
int five = 0;
for (int i = 1; i <= n; i++)
{
    three++;
    five++;
    if (three == 3 && five == 5)
    {
        Console.WriteLine("FizzBuzz");
        three = 0;
        five = 0;
    }
    else if (three == 3)
    {
        Console.WriteLine("Fizz");
        three = 0;
    }
    else if (five == 5)
    {
        Console.WriteLine("Buzz");
        five = 0;
    }
    else
    {
        Console.WriteLine(i);
    }
}
