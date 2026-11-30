using System.Text.RegularExpressions;

string line = Console.ReadLine().Trim();
string clean = Regex.Replace(line.ToLower(), "[^a-z0-9]", "");
Console.WriteLine($"\"{line}\" {(IsPalindrome(clean) ? "is" : "is not")} a palindrome");

bool IsPalindrome(string text)
{
    // TODO: os três casos, de forma recursiva
    return false;
}
