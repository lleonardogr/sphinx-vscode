## Em resumo

Dê a cada pedaço do problema seu próprio método, e monte métodos maiores a partir dos menores. Cada um é curto, tem um nome que o explica, e pode ser testado sozinho. Os slides mostram `Lcm` pedindo ajuda a `Gcd`.

<!-- readings -->

![Lcm(4, 6) chama Gcd(4, 6), que devolve 2, e Lcm o usa para devolver 4 / 2 * 6 = 12](helper-calls-steps.pt-br.svg)

## 1. Métodos que chamam métodos

```csharp
Console.WriteLine($"GCD = {Gcd(12, 18)}, LCM = {Lcm(12, 18)}");

int Gcd(int a, int b)
{
    while (b != 0)
    {
        int r = a % b;
        a = b;
        b = r;
    }
    return a;
}

long Lcm(int a, int b) => (long)a / Gcd(a, b) * b;
```

🧪 **Experimente:** tente dois números grandes, como 2000000000 e 1999999999. O que daria errado sem o `(long)`?

## Pratique

- MDC e MMC
- Números perfeitos
