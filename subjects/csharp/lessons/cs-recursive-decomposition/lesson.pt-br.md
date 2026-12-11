## Em resumo

Alguns problemas se dividem em duas cópias menores deles mesmos. Para mover `n` discos de A para C: mova `n − 1` para fora do caminho, em B, mova o maior para C, e depois mova os `n − 1` de B para cima dele. Confiar nas chamadas recursivas deixa um quebra-cabeça difícil com poucas linhas.

<!-- readings -->

## 1. Duas chamadas recursivas: Torre de Hanói

```csharp
int moves = 0;
Hanoi(3, 'A', 'C', 'B');
Console.WriteLine($"{moves} moves");

void Hanoi(int n, char from, char to, char via)
{
    if (n == 0) return;
    Hanoi(n - 1, from, via, to);
    Console.WriteLine($"disk {n}: {from} -> {to}");
    moves++;
    Hanoi(n - 1, via, to, from);
}
```

🧪 **Experimente:** tente 1, 2 e 4 discos e compare as contagens de movimentos com 2ⁿ − 1.

## Pratique

- Palíndromo recursivo
- Torre de Hanói
