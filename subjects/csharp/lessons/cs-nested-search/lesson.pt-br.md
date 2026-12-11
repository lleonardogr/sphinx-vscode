## Em resumo

O laço de dentro não precisa imprimir: ele pode **testar** cada valor do laço de fora. Para achar primos, o laço de fora escolhe cada número e o de dentro procura um divisor, parando com `break` no primeiro.

- **Reusar a variável de fora** no laço de dentro (`for (int row …)` duas vezes) não compila em C#.
- **Terminar a linha dentro do laço de dentro** imprime um item por linha.
- **Reiniciar uma flag no lugar errado:** `bool prime = true;` vai dentro do laço de fora, antes do de dentro.
- **`break` sai só do laço de dentro**, não dos dois.

<!-- readings -->

## 1. Um laço interno que testa

```csharp
for (int k = 2; k <= 20; k++)
{
    bool prime = true;
    for (int d = 2; d * d <= k; d++)
    {
        if (k % d == 0)
        {
            prime = false;
            break;
        }
    }
    if (prime) Console.Write(k + " ");
}
```

🧪 **Experimente:** imprima os números compostos no lugar. Por que `d * d <= k` basta, e quantas voltas internas o 19 precisa?

## Pratique

- Primos até N
