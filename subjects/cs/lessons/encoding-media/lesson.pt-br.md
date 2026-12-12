## Em resumo

Uma imagem é uma grade de **pixels**, e cada pixel em geral ocupa 3 bytes: vermelho, verde e azul, de 0 a 255, que é exatamente o que uma cor hex como `#FF8800` escreve. Uma foto Full HD tem 1920 × 1080 pixels, então cerca de 6 MB antes da compressão.

O som é guardado como **amostras**: os CDs medem a onda 44.100 vezes por segundo, 2 bytes por amostra, em 2 canais. Mídia crua é grande, então é **comprimida**: a compressão **sem perdas** (PNG, ZIP, codificação por repetição) devolve cada bit; a compressão **com perdas** (JPEG, MP3) também descarta detalhes que as pessoas mal notam e deixa os arquivos cerca de dez vezes menores.

<!-- readings -->

## 1. Imagens: pixels

```java
int[][] gray = {
    {0, 64, 128},
    {64, 128, 192},
    {128, 192, 255},
};
String shades = " .:-=+*#%@";
for (int[] row : gray) {
    StringBuilder line = new StringBuilder();
    for (int v : row) line.append(shades.charAt(v * (shades.length() - 1) / 255)).append(' ');
    IO.println(line);
}
```

🧪 **Experimente:** aumente a grade para 5 × 5 com um degradê do preto ao branco. Que caractere representa o 255?

## Pratique

- Codificação por comprimento de sequência
- Cores em hexadecimal
