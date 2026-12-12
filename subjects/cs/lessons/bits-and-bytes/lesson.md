## In short

A **bit** is 0 or 1, and a **byte** is 8 bits. Each extra bit doubles the possibilities, so **n bits have 2ⁿ values**, from 0 to 2ⁿ − 1: a byte holds 0 to 255, 16 bits 0 to 65,535. Turned around, a number needs as many bits as the times you can halve it before reaching 0: 300 needs 9 bits.

Sizes use two kinds of prefixes. **SI prefixes** multiply by 1000: 1 KB = 1000 bytes, 1 MB = 1000² bytes, 1 GB = 1000³. **Binary prefixes** multiply by 1024: 1 KiB = 1024 bytes, 1 MiB = 1024², 1 GiB = 1024³. Disk makers use SI, while some systems show binary units with SI names, which is why a "1 TB" disk shows up as about 931 "GB".

<!-- readings -->

## 1. n bits, 2ⁿ values

```java
for (int bits : new int[] {1, 2, 4, 8, 16, 32, 64}) {
    String values = bits < 64 ? String.format("%,d", 1L << bits) : "18,446,744,073,709,551,616";
    IO.println(String.format("%2d bits: %s values", bits, values));
}
```

🧪 **Try it:** how many bits does a number up to 1,000,000 need? Use `Integer.toBinaryString(1_000_000).length()` to check your guess.

## Practice

- How Many Bits?
- Storage Units
