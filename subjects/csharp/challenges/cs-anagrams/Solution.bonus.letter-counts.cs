string first = Console.ReadLine().ToLower().Replace(" ", "");
string second = Console.ReadLine().ToLower().Replace(" ", "");
int[] counts = new int[26];
foreach (char c in first)
{
    counts[c - 'a']++;
}
foreach (char c in second)
{
    counts[c - 'a']--;
}
bool same = true;
foreach (int count in counts)
{
    if (count != 0) same = false;
}
Console.WriteLine(same ? "Anagrams" : "Not anagrams");
