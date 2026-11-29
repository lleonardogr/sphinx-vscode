## Em resumo

Um laço dentro de outro roda **inteiro** a cada volta do de fora. O laço de fora em geral escolhe uma linha e o de dentro anda por ela.

```csharp
for (int row = 1; row <= 3; row++)
{
    for (int col = 1; col <= row; col++)
    {
        Console.Write("*");
    }
    Console.WriteLine();     // termina a linha
}
// *
// **
// ***
```

`Console.Write` continua imprimindo na mesma linha; `Console.WriteLine()` a termina. O limite do laço de dentro pode depender da variável de fora, como `col <= row` faz.

**Cuidado:** dê ao laço de dentro sua própria variável (`col`, não `row` de novo), e termine cada linha **depois** do laço de dentro.

<!-- readings -->

## Vindo do Java?

A mesma ideia, em cada linguagem:

| Java | C# |
|---|---|
| `IO.print("*")` / `IO.println()` | `Console.Write("*")` / `Console.WriteLine()` |
| `break outer;` com rótulo | sem break com rótulo: use um `bool` ou `return` |
| `"%3d".formatted(x)` | `$"{x,3}"` |
