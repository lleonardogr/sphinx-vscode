## In short

A `string` is a sequence of `char`s. `s.Length` is how many there are, `s[i]` is the character at index `i` (from `0`), and `s[^1]` counts from the end. A `for` or `foreach` loop walks through them.

```csharp
string word = "Level";
Console.WriteLine(word[0]);        // L
Console.WriteLine(word[^1]);       // l
int vowels = 0;
foreach (char c in word.ToLower())
{
    if ("aeiou".Contains(c)) vowels++;
}
Console.WriteLine(char.IsUpper(word[0]));   // True
```

A `char` goes in single quotes (`'a'`), a `string` in double quotes (`"a"`).

**Watch out:** strings never change: `word.ToUpper()` returns a **new** string and leaves `word` as it was.

<!-- readings -->

## Coming from Java?

The same idea, in each language:

| Java | C# |
|---|---|
| `s.length()` | `s.Length` (a property, no parentheses) |
| `s.charAt(i)` | `s[i]` |
| `s.charAt(s.length() - 1)` | `s[^1]` |
| `Character.isLetter(c)`, `Character.toUpperCase(c)` | `char.IsLetter(c)`, `char.ToUpper(c)` |
| `for (char c : s.toCharArray())` | `foreach (char c in s)` |
