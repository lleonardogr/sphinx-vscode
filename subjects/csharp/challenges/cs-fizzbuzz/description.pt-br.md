# FizzBuzz

O clássico! Imprima os números de 1 até `n`, um por linha, mas:

- para múltiplos de **3**, imprima `Fizz` no lugar do número;
- para múltiplos de **5**, imprima `Buzz`;
- para múltiplos de **3 e de 5 ao mesmo tempo**, imprima `FizzBuzz`.

**Entrada**

Um inteiro `n` (1 ≤ n ≤ 1000).

**Saída**

`n` linhas, como descrito.

**O que você precisa saber**

- `i % 3 == 0` é verdadeiro quando `i` é múltiplo de 3.
- A ordem importa numa cadeia `if … else if`: um múltiplo de 15 também é múltiplo de 3, então teste 15 primeiro.
