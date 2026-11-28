# Segundo maior

Encontre o **segundo maior valor diferente** de um array. Em `4 9 2 9 7` o maior é `9` e o segundo maior é `7` (o segundo `9` não conta, porque é o mesmo valor).

**Entrada**

- Linha 1: `n` (1 ≤ n ≤ 1000)
- Linha 2: `n` inteiros

**Saída**

`Second largest: 7`, ou `No second largest` quando todos os valores são iguais.

**O que você precisa saber**

- Uma passada basta: guarde o maior e o segundo maior vistos até agora.
- Valores iguais ao maior não contam como segundo valor.
- Um `bool found` diz se existe um segundo valor; sem ele, imprima `No second largest`.
