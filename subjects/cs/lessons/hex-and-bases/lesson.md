## In short

Long binary numbers are hard to read, so programmers use **hexadecimal**, base 16: digits 0–9, then A–F for 10 to 15. Because 16 = 2⁴, **one hex digit is exactly 4 bits**, and a byte is always two hex digits: `1011 0010` is `B2`. That's why colors (`#FF8800`), memory addresses and file dumps are written in hex.

Java can write a number in several bases: `0b1011` is binary, `0x2F` is hex, and a number that starts with `0`, like `010`, is **octal** (base 8), so it means 8, not 10. Underscores are allowed for reading: `0b1011_0010`, `1_000_000`.

- **Reading the remainders in the wrong order:** the first remainder is the **rightmost** bit.
- **A leading zero in Java:** `010` is octal 8, not ten.
- **Mixing up hex letters:** `A` is 10 and `F` is 15; there is no `G`.
- **Forgetting the zeros:** `101` and `1001` are different numbers (5 and 9).

<!-- readings -->

## 1. Hexadecimal: 4 bits per digit

```java
String hex = "FF8800";
int color = Integer.parseInt(hex, 16);
IO.println("red   " + (color >> 16));
IO.println("green " + ((color >> 8) & 0xFF));
IO.println("blue  " + (color & 0xFF));
IO.println(Integer.toBinaryString(0xB2) + " = " + 0xB2);
```

🧪 **Try it:** try the color `1E90FF`. Which pair of hex digits is the blue? Then split `B2` into its two halves by hand: `1011` and `0010`.

## Practice

- Hex to Decimal
- Base Converter
