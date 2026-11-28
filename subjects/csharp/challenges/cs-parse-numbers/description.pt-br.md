# Ler números (FormatException)

O registro de um sensor mistura números com lixo. Some os valores que são números inteiros e avise quais você precisou pular.

Para `12 abc 30 4.5 -7`:

```
Skipped: abc
Skipped: 4.5
Valid numbers: 3
Sum: 35
```

**Entrada**

Uma linha de valores separados por um espaço.

**Saída**

- `Skipped: valor` para cada valor que não é um `int` válido, na ordem da entrada
- `Valid numbers: k`
- `Sum: s` (a soma pode passar do tamanho de um `int`)

**O que você precisa saber**

- `int.Parse(texto)` lança uma `FormatException` quando o texto não é um número inteiro (`abc`, `4.5`), e uma `OverflowException` quando é, mas não cabe num `int`. (O Java lança `NumberFormatException` nos dois casos.)
- Um `try` pode ter vários blocos `catch`, ou um só com filtro: `catch (Exception e) when (e is FormatException or OverflowException)`.
- `int.TryParse` evitaria as exceções, mas este desafio é sobre capturá-las.
