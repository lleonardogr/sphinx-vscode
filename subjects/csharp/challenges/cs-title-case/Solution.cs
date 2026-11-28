string[] words = Console.ReadLine().Trim().Split(' ');
for (int i = 0; i < words.Length; i++)
{
    words[i] = words[i][..1].ToUpper() + words[i][1..].ToLower();
}
Console.WriteLine(string.Join(" ", words));
