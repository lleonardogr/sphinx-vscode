## Em resumo

Mudar uma variável a partir do próprio valor é tão comum que o C# tem atalhos: `total += 5` significa `total = total + 5` (também `-=`, `*=`, `/=`), e `count++` soma 1 (`count--` subtrai 1).

A `Math` traz cálculos prontos: `Math.Pow(a, b)`, `Math.Sqrt(x)`, `Math.Abs(x)`, `Math.Max` e `Math.Min`. O **`Math.Round`** tem uma surpresa: um valor exatamente no meio vai para o vizinho **par**, então `Math.Round(2.5)` é 2 e `Math.Round(3.5)` é 4 ("arredondamento bancário"). Para o arredondamento da escola, escreva `Math.Round(x, MidpointRounding.AwayFromZero)`. `Math.Round(x, 2)` arredonda para 2 casas.

<!-- readings -->

## 1. Atalhos: +=, ++ e --

```csharp
int total = 10;
total += 5;
total *= 2;
int count = 0;
count++;
count++;
count--;
Console.WriteLine($"{total} {count}");
```

🧪 **Experimente:** preveja os dois números antes. Depois acrescente `total /= 4;` e imprima: o resultado é inteiro?

### Experimente outro caso

Um grupo divide 17 moedas entre cinco pessoas. Preveja o quociente e o resto, depois mude o número de pessoas. Que relação os dois resultados precisam manter?

```csharp
int coins = 17, people = 5;
int each = coins / people, left = coins % people;
Console.WriteLine(each * people + left == coins);
```

## Pratique

- Celsius para Fahrenheit
- Conversor de tempo
- Dividir a conta
