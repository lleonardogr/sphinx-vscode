## Em resumo

Uma `string` é uma sequência de `char`s. `s.Length` é quantos há, `s[i]` é o caractere no índice `i` (a partir de `0`), e `s[^1]` conta a partir do fim. Um laço `for` ou `foreach` passa por eles.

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

Um `char` vai entre aspas simples (`'a'`), uma `string` entre aspas duplas (`"a"`).

**Cuidado:** strings nunca mudam: `word.ToUpper()` devolve uma string **nova** e deixa `word` como estava.

<!-- readings -->

## Vindo do Java?

A mesma ideia, em cada linguagem:

| Java | C# |
|---|---|
| `s.length()` | `s.Length` (uma propriedade, sem parênteses) |
| `s.charAt(i)` | `s[i]` |
| `s.charAt(s.length() - 1)` | `s[^1]` |
| `Character.isLetter(c)`, `Character.toUpperCase(c)` | `char.IsLetter(c)`, `char.ToUpper(c)` |
| `for (char c : s.toCharArray())` | `foreach (char c in s)` |
