int secret = int.Parse(Console.ReadLine());
int guesses = 0;
int guess = -1;
while (guess != secret)
{
    guess = int.Parse(Console.ReadLine());
    guesses++;
    if (guess < secret)
    {
        Console.WriteLine("Too low");
    }
    else if (guess > secret)
    {
        Console.WriteLine("Too high");
    }
}
Console.WriteLine($"Correct! You needed {guesses} guesses.");
