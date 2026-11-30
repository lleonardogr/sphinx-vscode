# Pirâmide de números

Imprima uma pirâmide de números com `n` linhas. A linha `r` conta de `1` até `r` e depois volta até `1`, com um espaço entre os números.

Para `n = 4`:

```
1
1 2 1
1 2 3 2 1
1 2 3 4 3 2 1
```

**Entrada**

Um número inteiro `n` (1 ≤ n ≤ 9).

**Saída**

`n` linhas, como acima. Nenhuma linha começa ou termina com espaço.

**O que você precisa saber**

- Um laço dentro de outro roda inteiro a cada volta do de fora.
- `Console.Write(x)` imprime sem terminar a linha; `Console.WriteLine()` termina.
- Ponha o espaço **antes** de cada número, menos do primeiro, para nenhuma linha começar ou terminar com espaço.
