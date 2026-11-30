using System.Text.RegularExpressions;

string line = Console.ReadLine().Trim();
string clean = Regex.Replace(line.ToLower(), "[^a-z0-9]", "");
Console.WriteLine($"\"{line}\" {(IsPalindrome(clean) ? "is" : "is not")} a palindrome");

bool IsPalindrome(string text)
{
    if (text.Length <= 1)
    {
        return true;
    }
    if (text[0] != text[^1])
    {
        return false;
    }
    return IsPalindrome(text[1..^1]);
}
