using System.Text;

string sentence = Console.ReadLine();
var result = new StringBuilder();
bool startOfWord = true;
foreach (char c in sentence)
{
    if (c == ' ')
    {
        result.Append(c);
        startOfWord = true;
    }
    else
    {
        result.Append(startOfWord ? char.ToUpper(c) : char.ToLower(c));
        startOfWord = false;
    }
}
Console.WriteLine(result);
