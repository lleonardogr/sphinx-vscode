string word = Console.ReadLine().Trim().ToLower();
bool palindrome = true;
for (int i = 0; i < word.Length / 2; i++)
{
    if (word[i] != word[word.Length - 1 - i])
    {
        palindrome = false;
        break;
    }
}
Console.WriteLine(palindrome ? "Palindrome" : "Not a palindrome");
