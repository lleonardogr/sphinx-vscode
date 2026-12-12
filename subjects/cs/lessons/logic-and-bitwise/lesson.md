## In short

Gates also do arithmetic. Adding two bits gives a **sum** bit, which is exactly XOR, and a **carry** bit, which is exactly AND: that's a **half adder**. Chain adders, passing each carry to the next column, and you can add whole numbers, which is what the CPU's arithmetic unit does.

A **logic gate** takes bits in and gives one bit out. **AND** is 1 only when both inputs are 1, **OR** when at least one is, **XOR** when they differ, and **NOT** flips its input. In Java, `&&`, `||` and `!` work on `boolean`s, while `&`, `|` and `^` also work on bits:

<!-- readings -->

## 1. Logic gates

```java
IO.println("a b | AND OR XOR");
for (int a = 0; a <= 1; a++) {
    for (int b = 0; b <= 1; b++) {
        IO.println(a + " " + b + " |  " + (a & b) + "   " + (a | b) + "   " + (a ^ b));
    }
}
```

🧪 **Try it:** add a NAND column, `1 - (a & b)`. Which row is the only 0? (Every other gate can be built from NAND alone.)

## Practice

- Parity Bit
- Ripple-Carry Adder
