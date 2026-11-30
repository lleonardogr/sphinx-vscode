# Somas da matriz

Uma **matriz** é uma grade de números com linhas e colunas. Leia uma e imprima a soma de cada linha, a soma de cada coluna e o total.

Para

```
1 2 3
4 5 6
```

a saída é

```
Row sums: 6 15
Column sums: 5 7 9
Total: 21
```

**Entrada**

- Linha 1: `rows cols` (de 1 a 20 cada)
- Depois, `rows` linhas com `cols` inteiros

**Saída**

As três linhas acima, com as somas separadas por um espaço.

**O que você precisa saber**

- O C# tem **arrays retangulares**: `int[,] grid = new int[rows, cols];`, lidos com `grid[r, c]`. `grid.GetLength(0)` é o número de linhas e `grid.GetLength(1)` o de colunas.
- (O C# também tem arrays *irregulares*, `int[][]`, um array de linhas como o do Java.)
- Dois laços aninhados visitam cada célula: o de fora escolhe a linha, o de dentro a coluna.
