## Em resumo

O Java faz contas como uma calculadora: `+`, `-`, `*` (vezes) e `/` (dividido por). Como na matemática, `*` e `/` vêm **antes** de `+` e `-`, e os parênteses mudam a ordem: `2 + 3 * 4` é `14`, enquanto `(2 + 3) * 4` é `20`.

Aqui está a surpresa: quando **os dois** lados de `/` são `int`, o resultado também é `int`, e as casas decimais são **descartadas**. `17 / 6` é `2`, não `2.83`. A outra metade dessa divisão é o `%`, o **resto**: `17 % 6` é `5`, porque 17 = 6 × 2 + 5.

<!-- readings -->

![17 / 6 são 2 caixas cheias, 17 % 6 são os 5 que sobram (6 × 2 + 5 = 17), e 17 / 6.0 mantém as casas decimais: 2,8333](division-steps.pt-br.svg)

## 1. Aritmética: + - * / e a ordem das operações

```java
IO.println(2 + 3 * 4);
IO.println((2 + 3) * 4);
IO.println(10 - 4 - 3);    // da esquerda para a direita: (10 - 4) - 3

double width = 2.5;
double height = 4;
IO.println("Área: " + width * height);
```

🧪 **Experimente:** preveja `10 - 4 - 3` e `10 - (4 - 3)` antes de rodar. Depois calcule a média de 6, 7 e 9: onde vão os parênteses?

## Pratique

- Operadores aritméticos
- Área e perímetro do retângulo
