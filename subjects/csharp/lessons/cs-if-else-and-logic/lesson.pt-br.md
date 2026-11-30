## Em resumo

Uma **condição** é uma expressão que dá `true` ou `false`: `age >= 18`, `x == y`, `name != ""`. O `if` executa um bloco só quando a condição é verdadeira; o `else if` tenta a próxima condição; o `else` pega tudo o que sobrou.

```csharp
int score = 83;
if (score >= 90)
{
    Console.WriteLine("A");
}
else if (score >= 80)
{
    Console.WriteLine("B");
}
else
{
    Console.WriteLine("C ou menos");
}
bool leap = (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;
```

`&&` é "e", `||` é "ou" e `!` é "não". Strings são comparadas pelo texto com `==`.

**Cuidado:** só o **primeiro** ramo verdadeiro roda, então ordene os testes do mais específico para o mais geral.

<!-- readings -->

## Vindo do Java?

A mesma ideia, em cada linguagem:

| Java | C# |
|---|---|
| `boolean` | `bool` |
| `a.equals(b)` para comparar strings | `a == b` compara o texto |
| `if (x > 0) { … } else { … }` | igual, com as chaves em geral em linhas próprias |
| imprime `true` / `false` | imprime `True` / `False` |
