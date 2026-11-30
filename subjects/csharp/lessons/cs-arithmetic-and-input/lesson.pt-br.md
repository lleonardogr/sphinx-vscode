## Em resumo

`+ - * /` funcionam como na matemática, com `*` e `/` antes de `+` e `-`. Entre dois `int`, `/` fica só com a parte inteira e `%` dá o resto. `Console.ReadLine()` lê uma linha como **texto**; `int.Parse` e `double.Parse` a transformam em número.

```csharp
int minutes = int.Parse(Console.ReadLine());     // digamos 135
Console.WriteLine($"{minutes / 60}h {minutes % 60}min");
double bill = double.Parse(Console.ReadLine());  // digamos 100
double each = bill / 3;
Console.WriteLine($"{each:F2} cada");            // 33.33 cada
Console.WriteLine($"{Math.Round(each)} arredondado");
```

`{x:F2}` mostra 2 casas decimais; `Math.Round` arredonda para o inteiro mais próximo, e um valor exatamente no meio vai para o **par** (2.5 vira 2).

**Cuidado:** `7 / 2` é `3`, não `3.5`. Escreva `7 / 2.0` quando precisar das casas decimais.

<!-- readings -->

## Vindo do Java?

A mesma ideia, em cada linguagem:

| Java | C# |
|---|---|
| `Integer.parseInt(IO.readln())` | `int.Parse(Console.ReadLine())` |
| `Double.parseDouble(text)` | `double.Parse(text)` |
| `Math.round(2.5)` é `3` | `Math.Round(2.5)` é `2` (as metades vão para o par) |
| `Math.pow`, `Math.sqrt`, `Math.abs` | `Math.Pow`, `Math.Sqrt`, `Math.Abs` |
| `NumberFormatException` | `FormatException` (ou `OverflowException`) |
