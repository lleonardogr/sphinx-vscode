## In short

Java's `int` uses 32 bits, from −2,147,483,648 to 2,147,483,647. When a result doesn't fit, the extra bits are dropped and it **wraps around**: `Integer.MAX_VALUE + 1` is `Integer.MIN_VALUE`, with no error. `Math.addExact` throws an exception instead, and `long` gives 64 bits of room.

After the binary point, the places are worth ½, ¼, ⅛, … so 0.5 and 0.25 are exact, but **0.1 repeats forever** in binary, like 1/3 in decimal. A `double` stores the closest value it can, in 64 bits: a sign, an exponent and a 52-bit fraction, about 15–17 significant digits. Small errors appear, and they add up.

<!-- readings -->

## 1. Overflow wraps around

```java
IO.println(Integer.toBinaryString(-5));     // 32 bits of -5
IO.println((byte) 200);                     // 200 doesn't fit in a byte
IO.println(Integer.MAX_VALUE + 1);          // wraps around
IO.println(Math.abs(Integer.MIN_VALUE));    // a surprise
```

🧪 **Try it:** explain the last line: why can't `Math.abs` make MIN_VALUE positive? Then try `Math.addExact(Integer.MAX_VALUE, 1)`.

## Practice

- Overflow Detector
- Binary Fractions
