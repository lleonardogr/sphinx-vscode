## In short

Java applies a gate to all 32 bits of an `int` at once: `&`, `|`, `^` and `~`. Shifting moves bits: `x << 1` doubles, and `x >> 1` halves, rounding down. A **mask** picks bits: `1 << k` has only bit k on, so `n & (1 << k)` tests it, `n | (1 << k)` turns it on, `n & ~(1 << k)` turns it off and `n ^ (1 << k)` flips it. The slides read one bit with a mask.

File permissions, colors and network flags pack several yes/no values into one number. Unix permissions use 3 bits each for the owner, the group and others: read (4), write (2) and execute (1), so `rwxr-x---` is 750 in octal.

<!-- readings -->

![The mask 1 << 4 selects bit 4 of 10110010: AND with it tests the bit, AND with its inverse clears it, giving 10100010](mask-steps.svg)

## 1. Shifts and masks

```java
int n = 0b1011_0010;
int k = 3;
IO.println("n:          " + Integer.toBinaryString(n));
IO.println("bit k on?   " + ((n >> k) & 1));
IO.println("turn on:    " + Integer.toBinaryString(n | (1 << k)));
IO.println("turn off:   " + Integer.toBinaryString(n & ~(1 << k)));
IO.println("flip:       " + Integer.toBinaryString(n ^ (1 << k)));
IO.println("n << 1:     " + Integer.toBinaryString(n << 1) + " = " + (n << 1));
```

🧪 **Try it:** try `k = 1` and `k = 7`. Then compute `-3 >> 1` and `-3 / 2`: why do they differ?

## Practice

- Permission Flags
- 8-bit Register
