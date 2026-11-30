## Em resumo

`Fib(n) = Fib(n − 1) + Fib(n − 2)` está certo, mas é lento: calcula os mesmos valores de novo e de novo, então o trabalho dobra a cada nível. A **memoização** guarda cada resposta na primeira vez e a reusa, transformando bilhões de chamadas em algumas dezenas.

```csharp
long[] memo = new long[91];
Console.WriteLine(Fib(90));     // 2880067194370816120, na hora

long Fib(int n)
{
    if (n < 2) return n;
    if (memo[n] == 0) memo[n] = Fib(n - 1) + Fib(n - 2);
    return memo[n];
}
```

O memo mora fora do método; uma função local consegue usá-lo porque enxerga as variáveis em volta. Um `Dictionary` serve quando as entradas não são números pequenos.

**Cuidado:** o memo precisa ser conferido **antes** da recursão, senão nada é guardado.

<!-- readings -->

## Vindo do Java?

A mesma ideia, em cada linguagem:

| Java | C# |
|---|---|
| um campo `long[] memo` | uma variável `long[] memo` que a função local captura |
| `Map<Integer, Long> memo = new HashMap<>()` | `var memo = new Dictionary<int, long>()` |
| `memo.computeIfAbsent(n, …)` | `if (!memo.TryGetValue(n, out var v)) { … }` |
