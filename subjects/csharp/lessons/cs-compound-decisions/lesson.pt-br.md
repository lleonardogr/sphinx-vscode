## Em resumo

`a && b` é verdadeiro só quando **os dois** são; `a || b` quando **pelo menos um** é; `!a` inverte um `bool`. O C# para antes: em `x != 0 && 10 / x > 1`, a divisão nunca roda quando `x` é 0 (curto-circuito). Use parênteses para deixar a ordem clara.

<!-- readings -->

## 1. &&, || e !

```csharp
int year = 1900;
bool leap = (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;
Console.WriteLine($"{year} bissexto: {leap}");
int x = 0;
Console.WriteLine(x != 0 && 10 / x > 1);   // a divisão é pulada
```

🧪 **Experimente:** tente 2000, 2024 e 2023. Depois troque os lados do `&&` na última linha e rode com `x = 0`.

## Pratique

- O maior de três
- Ano bissexto
- Classificador de triângulos
- Custo do frete
