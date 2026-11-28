# Potência (método)

Escreva um método `long Power(int b, int exponent)` que retorne `b` elevado a `exponent` (b<sup>exponent</sup>) como `long`, **usando um laço**.

Por exemplo, `Power(2, 10)` retorna `1024`, e qualquer número elevado a `0` é `1`.

**Entrada**

Dois inteiros: `base` e `exponent` (0 ≤ exponent ≤ 60, e o resultado sempre cabe em um `long`).

**Saída**

```
<base>^<exponent> = <resultado>
```

**O que você precisa saber**

- `base` é uma palavra reservada do C#, por isso o parâmetro se chama `b`.
- Um `int` multiplicado num `long` dá um `long`: `result *= b;` mantém o valor grande.
- `Math.Pow` daria um `double`, que perde dígitos em resultados grandes; aqui escreva o laço.
