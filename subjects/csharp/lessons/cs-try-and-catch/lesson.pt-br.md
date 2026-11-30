## Em resumo

Quando algo dá errado durante a execução, o C# **lança uma exceção**; se nada a captura, o programa para. O código que pode falhar vai no `try`; um bloco `catch` daquele tipo de exceção trata o problema, e o programa continua depois dele.

```csharp
string[] inputs = { "12", "abc", "99999999999" };
foreach (string text in inputs)
{
    try
    {
        int n = int.Parse(text);
        Console.WriteLine($"ok: {n}");
    }
    catch (FormatException)
    {
        Console.WriteLine($"não é número: {text}");
    }
    catch (OverflowException)
    {
        Console.WriteLine($"grande demais: {text}");
    }
}
```

O `finally` roda falhando ou não. `int.TryParse` evita a exceção quando entrada ruim é normal.

**Cuidado:** capture as exceções específicas que você espera, não qualquer `Exception`, senão bugs de verdade ficam escondidos.

<!-- readings -->

## Vindo do Java?

A mesma ideia, em cada linguagem:

| Java | C# |
|---|---|
| `ArithmeticException` (division by zero) | `DivideByZeroException` |
| `NumberFormatException` | `FormatException`, ou `OverflowException` para números grandes demais |
| `catch (A | B e)` | `catch (Exception e) when (e is A or B)` |
| `e.getMessage()` | `e.Message` |
| `ArrayIndexOutOfBoundsException` | `IndexOutOfRangeException` |
