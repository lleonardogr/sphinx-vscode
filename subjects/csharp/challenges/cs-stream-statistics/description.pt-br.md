# Estatísticas com LINQ

O LINQ já vem com cálculos prontos para números. Leia uma lista de números e imprima algumas estatísticas sobre eles.

**Resolva sem laços `for`, `foreach` ou `while`.**

**Entrada**

Uma linha de inteiros separados por um espaço.

**Saída**

```
Count: 6
Sum: 108
Min: 4
Max: 42
Average: 18.00
```

A média tem **duas** casas decimais.

**O que você precisa saber**

- `Sum()`, `Min()`, `Max()`, `Average()` e `Count()` são métodos prontos do LINQ (o `summaryStatistics()` do Java faz todos de uma vez).
- `ToList()` roda a consulta uma vez e guarda os números, para os cinco cálculos não converterem o texto cinco vezes.
- O `Sum` do LINQ com `int`s lança uma `OverflowException` se o total passar do limite do `int`: `Sum(n => (long)n)` soma como `long`.
- Uma média `decimal` imprime `18.125` como `18.13`, arredondando a metade para cima como a saída esperada; um `double` poderia imprimir `18.12`.
