string text = Console.ReadLine().ToLower();
int vowels = 0;
foreach (char c in text)
{
    if ("aeiou".Contains(c))
    {
        vowels++;
    }
}
Console.WriteLine(vowels);
