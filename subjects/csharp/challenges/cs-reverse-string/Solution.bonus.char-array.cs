char[] letters = Console.ReadLine().ToCharArray();
for (int left = 0, right = letters.Length - 1; left < right; left++, right--)
{
    (letters[left], letters[right]) = (letters[right], letters[left]);
}
Console.WriteLine(new string(letters));
