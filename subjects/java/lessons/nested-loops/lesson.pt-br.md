## Em resumo

Um laço pode ficar dentro de outro. Para **cada** volta do laço de fora, o laço de dentro roda **todas** as voltas dele. Com 3 linhas e 4 colunas, o corpo de dentro roda 3 × 4 = 12 vezes. É assim que se percorre grades e tabelas.

O limite do laço de dentro pode usar o contador de fora. Com `col <= row`, a linha 1 ganha 1 coluna, a linha 2 ganha 2, e assim por diante: um triângulo. Contar para trás no laço de fora o vira de cabeça para baixo, e imprimir espaços antes o empurra para a direita.

<!-- readings -->

![Para cada volta do laço de fora, o de dentro roda todas as voltas dele, 3 × 3 = 9 vezes no total; quando o de dentro para em col <= row, as linhas crescem num triângulo](nested-steps.pt-br.svg)

## 1. Laços dentro de laços

```java
for (int row = 1; row <= 3; row++) {
    for (int col = 1; col <= 4; col++) {
        IO.print("(" + row + "," + col + ") ");
    }
    IO.println();   // fim da linha
}
```

🧪 **Experimente:** faça um quadrado 5 × 5 de `#`. Depois faça o laço de dentro rodar `col <= row` vezes: que forma aparece?

## Pratique

- Tabuada
- Pirâmide de números
