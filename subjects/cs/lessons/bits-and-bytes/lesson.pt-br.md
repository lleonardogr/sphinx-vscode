## Em resumo

Um **bit** é 0 ou 1, e um **byte** são 8 bits. Cada bit a mais dobra as possibilidades, então **n bits têm 2ⁿ valores**, de 0 a 2ⁿ − 1: um byte guarda de 0 a 255, 16 bits de 0 a 65.535. Ao contrário, um número precisa de tantos bits quantas vezes dá para dividi-lo ao meio antes de chegar a 0: 300 precisa de 9 bits.

Tamanhos usam dois tipos de prefixo. Os **prefixos SI** multiplicam por 1000: 1 KB = 1000 bytes, 1 MB = 1000² bytes, 1 GB = 1000³. Os **prefixos binários** multiplicam por 1024: 1 KiB = 1024 bytes, 1 MiB = 1024², 1 GiB = 1024³. Os fabricantes de disco usam SI, enquanto alguns sistemas mostram unidades binárias com nomes SI, e por isso um disco de "1 TB" aparece com cerca de 931 "GB".

<!-- readings -->

## 1. n bits, 2ⁿ valores

```java
for (int bits : new int[] {1, 2, 4, 8, 16, 32, 64}) {
    String values = bits < 64 ? String.format("%,d", 1L << bits) : "18,446,744,073,709,551,616";
    IO.println(String.format("%2d bits: %s valores", bits, values));
}
```

🧪 **Experimente:** quantos bits um número até 1.000.000 precisa? Use `Integer.toBinaryString(1_000_000).length()` para conferir seu palpite.

## Pratique

- Quantos bits?
- Unidades de armazenamento
