string first = Console.ReadLine().ToLower().Replace(" ", "");
string second = Console.ReadLine().ToLower().Replace(" ", "");
bool same = first.Length == second.Length;
for (char c = 'a'; c <= 'z' && same; c++)
{
    same = Count(first, c) == Count(second, c);
}
Console.WriteLine(same ? "Anagrams" : "Not anagrams");

int Count(string text, char letter)
{
    int n = 0;
    foreach (char c in text)
    {
        if (c == letter) n++;
    }
    return n;
}
