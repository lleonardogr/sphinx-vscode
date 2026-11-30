# Dia da semana

Leia um número de 1 a 7 e imprima o dia da semana correspondente, em inglês, sendo **1 segunda-feira** (`Monday`) e **7 domingo** (`Sunday`).

Para qualquer outro número, imprima `Invalid day`.

**Entrada**

Um inteiro `n`.

**Saída**

`Monday`, `Tuesday`, `Wednesday`, `Thursday`, `Friday`, `Saturday`, `Sunday` ou `Invalid day`.

Use um `switch` neste desafio.

**O que você precisa saber**

- Uma instrução `switch` pula para o `case` que bate com o valor. Em C#, todo `case` precisa terminar com `break` (ou `return`): ele nunca cai no próximo.
- `default:` roda quando nenhum case bate.
- O C# também tem **switch como expressão**, que dá um valor: `string name = day switch { 1 => "Monday", _ => "?" };`. `_` aceita qualquer valor.
