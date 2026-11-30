string name = Console.ReadLine();
string initials = "";
foreach (string word in name.Split(' ', StringSplitOptions.RemoveEmptyEntries))
{
    initials += char.ToUpper(word[0]) + ".";
}
Console.WriteLine(initials);
