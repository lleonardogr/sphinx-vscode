## Em resumo

Um método pode capturar uma exceção de baixo nível e lançar uma sua com uma mensagem mais clara, assim quem chama tem um só tipo de erro para tratar. `checked(a * b)` faz o estouro de inteiros lançar uma `OverflowException` em vez de dar a volta sem avisar.

<!-- readings -->

## 1. Transformando erros nos seus

```csharp
foreach (var (a, op, b) in new[] { (7, "+", 5), (65536, "*", 32768), (9, "/", 0), (2, "^", 3) })
{
    try
    {
        Console.WriteLine($"{a} {op} {b} = {Calculate(a, op, b)}");
    }
    catch (CalculatorException e)
    {
        Console.WriteLine($"Error: {e.Message}");
    }
}

int Calculate(int a, string op, int b)
{
    try
    {
        return op switch
        {
            "+" => checked(a + b),
            "*" => checked(a * b),
            "/" => a / b,
            _ => throw new CalculatorException($"unknown operator {op}"),
        };
    }
    catch (DivideByZeroException)
    {
        throw new CalculatorException("division by zero");
    }
    catch (OverflowException)
    {
        throw new CalculatorException("overflow");
    }
}

class CalculatorException(string message) : Exception(message);
```

🧪 **Experimente:** tire o `checked` da multiplicação: quanto `65536 * 32768` dá agora?

## Pratique

- Calculadora robusta
