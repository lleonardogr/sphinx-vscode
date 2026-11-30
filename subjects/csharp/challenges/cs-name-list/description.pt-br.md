# Arrumar uma lista de nomes

Um formulário de inscrição juntou nomes com maiúsculas bagunçadas e repetidos. Arrume a lista com LINQ:

1. deixe cada nome com a **primeira letra maiúscula** e o resto minúsculo (`bOB` → `Bob`);
2. tire os **repetidos**;
3. **ordene** em ordem alfabética;
4. imprima separados por `, `.

**Resolva sem laços `for`, `foreach` ou `while`.**

**Entrada**

Uma linha de nomes separados por um espaço.

**Saída**

Os nomes arrumados, por exemplo `Alice, Bob, Carol`.

**O que você precisa saber**

- Cada passo do LINQ devolve uma sequência nova, então os passos se encadeiam: `.Select(…).Distinct().Order()`.
- `Distinct()` descarta repetidos, ficando com o primeiro de cada; `Order()` ordena os próprios valores.
- Capitalize **antes** do `Distinct()`, para `bob` e `BOB` virarem o mesmo `Bob`.
