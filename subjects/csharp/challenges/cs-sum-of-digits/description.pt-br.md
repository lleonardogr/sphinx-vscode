# Soma dos dígitos

Leia um número não negativo e imprima a soma dos seus dígitos. Por exemplo, para `1234` a resposta é `1 + 2 + 3 + 4 = 10`.

Resolva com **matemática**, não com Strings:

- `n % 10` dá o último dígito (`1234 % 10` é `4`);
- `n / 10` remove o último dígito (`1234 / 10` é `123`).

**Entrada**

Um inteiro `n` (0 ≤ n ≤ 2.000.000.000).

**Saída**

A soma dos dígitos de `n`.

**O que você precisa saber**

- `n % 10` é o último dígito, e `n / 10` o tira.
- Um laço `while` é a escolha natural: você não sabe de antemão quantos dígitos há.
