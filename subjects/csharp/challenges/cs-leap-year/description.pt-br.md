# Ano bissexto

Um ano é **bissexto** se:

- é divisível por 4, **e**
- **não** é divisível por 100, **a não ser que** também seja divisível por 400.

Então 2024 e 2000 são bissextos, mas 1900 e 2023 não são.

**Entrada**

Um ano (um inteiro positivo).

**Saída**

`Leap year` (bissexto) ou `Not a leap year` (não bissexto).

**O que você precisa saber**

- `&&` (e) é verdadeiro quando os dois lados são; `||` (ou) quando pelo menos um é; `!` troca verdadeiro por falso.
- Os parênteses deixam a ordem clara: `(a && b) || c`.
