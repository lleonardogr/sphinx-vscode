string text = Console.ReadLine().ToLower();
int left = 0, right = text.Length - 1;
bool palindrome = true;
while (left < right)
{
    if (!char.IsLetterOrDigit(text[left]))
    {
        left++;
    }
    else if (!char.IsLetterOrDigit(text[right]))
    {
        right--;
    }
    else if (text[left] != text[right])
    {
        palindrome = false;
        break;
    }
    else
    {
        left++;
        right--;
    }
}
Console.WriteLine(palindrome ? "Palindrome" : "Not a palindrome");
