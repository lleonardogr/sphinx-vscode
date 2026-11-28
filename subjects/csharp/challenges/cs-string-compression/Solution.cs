using System.Text;

string text = Console.ReadLine().Trim();
var compressed = new StringBuilder();
int count = 1;
for (int i = 1; i <= text.Length; i++)
{
    if (i < text.Length && text[i] == text[i - 1])
    {
        count++;
    }
    else
    {
        compressed.Append(text[i - 1]).Append(count);
        count = 1;
    }
}
Console.WriteLine(compressed.Length < text.Length ? compressed.ToString() : text);
