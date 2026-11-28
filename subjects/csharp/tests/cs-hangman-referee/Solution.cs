string secret = Console.ReadLine().Trim();
int lives = 6;
string guessed = "";
Console.WriteLine(Mask());
while (lives > 0 && !Revealed())
{
    string guess = Console.ReadLine().Trim().ToLower();
    if (guess.Length != 1 || !char.IsLetter(guess[0]))
    {
        Console.WriteLine("Invalid guess");
        continue;
    }
    if (guessed.Contains(guess))
    {
        Console.WriteLine($"Already guessed: {guess}");
        continue;
    }
    guessed += guess;
    if (secret.Contains(guess))
    {
        Console.WriteLine("Good guess!");
    }
    else
    {
        lives--;
        Console.WriteLine($"Wrong! Lives left: {lives}");
    }
    Console.WriteLine(Mask());
}
Console.WriteLine((lives > 0 ? "You win!" : "You lose!") + $" The word was {secret}");

string Mask()
{
    string line = "Word:";
    foreach (char c in secret)
    {
        line += " " + (guessed.Contains(c) ? c : '_');
    }
    return line;
}

bool Revealed()
{
    foreach (char c in secret)
    {
        if (!guessed.Contains(c)) return false;
    }
    return true;
}
