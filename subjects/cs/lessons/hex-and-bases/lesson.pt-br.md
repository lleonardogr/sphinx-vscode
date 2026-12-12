## Em resumo

Números binários longos são difíceis de ler, então os programadores usam o **hexadecimal**, base 16: dígitos 0–9, depois A–F para 10 a 15. Como 16 = 2⁴, **um dígito hex é exatamente 4 bits**, e um byte é sempre dois dígitos hex: `1011 0010` é `B2`. Por isso cores (`#FF8800`), endereços de memória e conteúdos de arquivos são escritos em hex.

O Java consegue escrever um número em várias bases: `0b1011` é binário, `0x2F` é hex, e um número que começa com `0`, como `010`, é **octal** (base 8), então quer dizer 8, não 10. Sublinhados são permitidos para facilitar a leitura: `0b1011_0010`, `1_000_000`.

<!-- readings -->

## 1. Hexadecimal: 4 bits por dígito

```java
String hex = "FF8800";
int color = Integer.parseInt(hex, 16);
IO.println("vermelho " + (color >> 16));
IO.println("verde    " + ((color >> 8) & 0xFF));
IO.println("azul     " + (color & 0xFF));
IO.println(Integer.toBinaryString(0xB2) + " = " + 0xB2);
```

🧪 **Experimente:** tente a cor `1E90FF`. Qual par de dígitos hex é o azul? Depois separe `B2` nas duas metades à mão: `1011` e `0010`.

## Pratique

- Hexadecimal para decimal
- Conversor de bases
