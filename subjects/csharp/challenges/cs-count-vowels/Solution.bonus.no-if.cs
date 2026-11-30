string text = Console.ReadLine().ToLower();
int vowels = 0;
foreach (char c in text)
{
    switch (c)
    {
        case 'a' or 'e' or 'i' or 'o' or 'u':
            vowels++;
            break;
    }
}
Console.WriteLine(vowels);
