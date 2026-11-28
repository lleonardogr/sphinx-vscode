# Calculadora robusta

Uma calculadora lê linhas como `7 + 5`. Usuários digitam de tudo, então ela **nunca pode quebrar**: todo problema vira uma mensagem de erro, e a próxima linha continua sendo lida.

| Problema | Imprima |
|----------|---------|
| a linha não tem exatamente 3 partes | `Error: expected number operator number` |
| um número não é um `int` válido | `Error: not a number` |
| o operador não é `+ - * / %` | `Error: unknown operator ^` |
| `/` ou `%` por zero | `Error: division by zero` |
| o resultado não cabe em um `int` | `Error: overflow` |

Nos outros casos imprima `7 + 5 = 12` (divisão inteira e resto para `/` e `%`). Confira os problemas **na ordem da tabela**: `abc ^ 0` é `not a number`.

**Entrada**

- Linha 1: `t`, o número de linhas
- Depois, `t` linhas; as partes são separadas por um ou mais espaços

**Saída**

Uma linha por linha da entrada.

**O que você precisa saber**

- Por padrão, a aritmética de `int` do C# dá a volta sem avisar quando estoura; `checked(a * b)` lança uma `OverflowException` no lugar. (O Java tem `Math.multiplyExact`.)
- Capturar uma exceção e lançar outra com uma mensagem mais clara transforma vários problemas num tipo só: `throw new CalculatorException("overflow");`.
- Cuidado com a ordem: um número grande demais para um `int` na **conversão** é "not a number", mas um resultado grande demais é "overflow".
