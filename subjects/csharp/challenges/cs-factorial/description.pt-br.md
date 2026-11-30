# Fatorial

O fatorial de `n` (escrito `n!`) é o produto de todos os números inteiros de 1 até `n`:

```
5! = 1 × 2 × 3 × 4 × 5 = 120
```

Por definição, `0! = 1`.

**Entrada**

Um inteiro `n` (0 ≤ n ≤ 20).

**Saída**

O valor de `n!`.

**O que você precisa saber**

- Um `int` guarda até uns 2 bilhões; um `long`, até uns 9,2 × 10¹⁸, o bastante para 20!.
- Um produto começa em `1` (não em `0`), e `0!` é `1`, então um laço que não roda já dá a resposta certa.
