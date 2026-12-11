## Em resumo

O C# faz contas como uma calculadora: `+`, `-`, `*` (vezes) e `/` (dividido por). Como na matemática, `*` e `/` vêm **antes** de `+` e `-`, e os parênteses mudam a ordem: `2 + 3 * 4` é `14`, enquanto `(2 + 3) * 4` é `20`.

Quando **os dois** lados de `/` são `int`, o resultado também é `int`, e as casas decimais são **descartadas**: `17 / 6` é `2`. A outra metade é o `%`, o **resto**: `17 % 6` é `5`. Para manter as casas decimais, faça um dos lados ser `double`: `17 / 6.0`, ou `(double)a / b` com variáveis. Os slides acompanham isso.

<!-- readings -->

![17 / 6 são 2 caixas cheias, 17 % 6 são os 5 que sobram (6 × 2 + 5 = 17), e 17 / 6.0 mantém as casas decimais: 2,8333](division-steps.pt-br.svg)

## 1. Aritmética e a ordem das operações

```csharp
Console.WriteLine(2 + 3 * 4);
Console.WriteLine((2 + 3) * 4);
Console.WriteLine(10 - 4 - 3);    // da esquerda para a direita: (10 - 4) - 3
double width = 2.5;
double height = 4;
Console.WriteLine($"Área: {width * height}");
```

🧪 **Experimente:** preveja `10 - (4 - 3)` antes de rodar. Depois calcule a média de 6, 7 e 9: onde vão os parênteses?

## Pratique

- Operadores aritméticos
- Área e perímetro do retângulo
