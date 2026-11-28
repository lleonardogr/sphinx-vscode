# Soma dos dígitos recursiva

Dois métodos recursivos sobre os dígitos de um número:

- `DigitSum(n)`: a soma dos dígitos. `DigitSum(9875) = 9 + 8 + 7 + 5 = 29`.
- `DigitalRoot(n)`: some os dígitos **de novo e de novo** até sobrar um dígito. `9875 → 29 → 11 → 2`.

Para `9875`:

```
Digit sum: 29
Digital root: 2
```

**Entrada**

Um número inteiro `n` (0 ≤ n ≤ 10¹⁸).

**Saída**

As duas linhas acima.

**O que você precisa saber**

- `n % 10` é o último dígito e `n / 10` o tira, como na unidade de laços, mas agora o método chama a si mesmo em vez de repetir num laço.
- Um método recursivo pode usar outro: `DigitalRoot(DigitSum(n))`.
- `(int)(n % 10)` transforma o dígito `long` num `int`.
