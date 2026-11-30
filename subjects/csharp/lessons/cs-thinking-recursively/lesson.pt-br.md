## Em resumo

Um método **recursivo** resolve um problema chamando **a si mesmo** numa versão menor dele. Todo método recursivo precisa de um **caso base**, pequeno o bastante para responder direto, e de um **caso recursivo** que anda em direção a ele.

```csharp
Console.WriteLine(Factorial(5));          // 120
Console.WriteLine(IsPalindrome("level")); // True

long Factorial(int n)
{
    if (n <= 1) return 1;                 // caso base
    return n * Factorial(n - 1);          // problema menor
}

bool IsPalindrome(string s) =>
    s.Length <= 1 || (s[0] == s[^1] && IsPalindrome(s[1..^1]));
```

Cada chamada espera na **pilha de chamadas** até a chamada de baixo voltar.

**Cuidado:** sem caso base, ou com uma chamada que não fica menor, a pilha estoura e o programa quebra.

<!-- readings -->

## Vindo do Java?

A mesma ideia, em cada linguagem:

| Java | C# |
|---|---|
| `long factorial(int n)` antes do `main` | `long Factorial(int n)` como função local |
| `s.substring(1, s.length() - 1)` | `s[1..^1]` |
| `StackOverflowError` | `StackOverflowException` (não dá para capturar: o processo termina) |
| sobrecargas para um parâmetro a mais | um parâmetro opcional: `long Factorial(int n, long acc = 1)` |
