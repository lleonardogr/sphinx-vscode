using System.Text.RegularExpressions;

string line = Console.ReadLine().Trim();
string clean = Regex.Replace(line.ToLower(), "[^a-z0-9]", "");
Console.WriteLine($"\"{line}\" {(IsPalindrome(clean) ? "is" : "is not")} a palindrome");

bool IsPalindrome(string text) => IsPalindromeBetween(text, 0, text.Length - 1);

bool IsPalindromeBetween(string text, int left, int right)
{
    if (left >= right)
    {
        return true;
    }
    if (text[left] != text[right])
    {
        return false;
    }
    return IsPalindromeBetween(text, left + 1, right - 1);
}
