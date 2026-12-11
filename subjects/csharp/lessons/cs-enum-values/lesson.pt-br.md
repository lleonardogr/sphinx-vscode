## Em resumo

Um **enum** dá nome a um conjunto fixo de valores: `enum Day { Mon, Tue, … }`. Cada valor é um número por baixo (0, 1, 2… a não ser que você escolha), então `(int)Coin.Dime` pode carregar um significado, como os centavos. `Enum.GetValues<Coin>()` lista em ordem, `ToString()` dá o nome, e `Enum.Parse<Coin>("Dime")` lê um a partir de texto.

<!-- readings -->

## 1. Enums

```csharp
Coin[] pocket = { Coin.Dime, Coin.Penny, Coin.Dime, Coin.Quarter };
int total = 0;
foreach (Coin c in pocket) total += (int)c;
Console.WriteLine($"{total} centavos");
foreach (Coin c in Enum.GetValues<Coin>())
{
    Console.Write($"{c}={(int)c} ");
}
Console.WriteLine();
Console.WriteLine(Enum.Parse<Coin>("Nickel") == Coin.Nickel);

enum Coin { Penny = 1, Nickel = 5, Dime = 10, Quarter = 25 }
```

🧪 **Experimente:** faça um switch numa moeda para imprimir a cor (cobre ou prata). O que `(Coin)7` imprime?

## Pratique

- Moedas (enum)
