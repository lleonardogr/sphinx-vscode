## In short

In decimal, each position is worth **10 times** the one to its right: 4705 is 4 × 1000 + 7 × 100 + 0 × 10 + 5. The 0 still matters: it keeps the 7 in the hundreds. Any base works the same way: the positions are powers of the base.

**Binary** uses base 2: only the digits 0 and 1, with positions worth 1, 2, 4, 8, 16, 32, 64, 128… To read a binary number, add the place values that have a 1: `10110010` is 128 + 32 + 16 + 2 = 178. Counting in binary, the last bit flips every time, the next one every second time, and so on.

<!-- readings -->

![Converting 13 to binary by dividing by 2: the remainders 1, 0, 1, 1 read backwards give 1101](to-binary-steps.svg)

## 1. Place value

```java
int n = 4705;
int place = 1;
while (n > 0) {
    IO.println((n % 10) + " × " + place);
    n /= 10;
    place *= 10;
}
```

🧪 **Try it:** try 1000005: how many lines print, and why do the zeros count? Then change all three 10s (`% 10`, `/= 10` and `*= 10`) to 8: what does 4705 look like in base 8?

## Practice

- Binary to Decimal
- Decimal to Binary
