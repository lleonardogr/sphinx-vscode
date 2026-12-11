## Em resumo

Para pensar recursivamente, suponha que o método já funciona para uma entrada menor e use-o: `n! = n × (n − 1)!`. Depois acrescente o caso base que para a corrente: `1! = 1`. Cada chamada espera na pilha de chamadas enquanto a menor roda, e os resultados voltam, como mostram os slides.

<!-- readings -->

![Fact(3) chama Fact(2), que chama Fact(1); o caso base devolve 1, depois Fact(2) devolve 2 e Fact(3) devolve 6](recursion-stack-steps.pt-br.svg)

## 1. Caso base e caso recursivo

```csharp
Console.WriteLine(Fact(3));

long Fact(int n)
{
    Console.WriteLine($"Fact({n}) começa");
    if (n <= 1) return 1;
    long result = n * Fact(n - 1);
    Console.WriteLine($"Fact({n}) devolve {result}");
    return result;
}
```

🧪 **Experimente:** chame `Fact(5)` e acompanhe as linhas. O que aconteceria sem o caso base? (Pense; não rode.)

## Pratique

- Fatorial recursivo
- Soma dos dígitos recursiva
