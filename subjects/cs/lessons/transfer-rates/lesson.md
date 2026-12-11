## In short

Network speeds are in **bits** per second (Mbps, with a lower-case b), while files are in **bytes** (MB, upper-case B). Divide by 8 to compare: a 100 Mbps connection moves at most 12.5 MB per second, and in practice a bit less.

A number bigger than 255 takes several bytes, stored in one of two orders. **Big-endian** puts the most significant byte first, as we write numbers; **little-endian** puts the least significant first. Intel and ARM processors and many file formats are little-endian; network protocols are big-endian. The slides split 300 = `0x012C` both ways.

- **b vs B:** Mbps is megabits, MB is megabytes, eight times more.
- **KB vs KiB:** 1000 vs 1024; the difference grows with each prefix (about 10% at TB).
- **Assuming one byte order:** reading a little-endian file as big-endian gives nonsense numbers.
- **A byte in Java is signed:** `(byte) 200` is −56; use `b & 0xFF` to read 0–255.

<!-- readings -->

![The number 300, 0x012C, stored big-endian as 01 2C and little-endian as 2C 01, and read back as 44 + 1 × 256](endianness-steps.svg)

## 1. Bits per second and bytes

```java
double megabitsPerSecond = 100;
double fileMegabytes = 700;
double seconds = fileMegabytes * 8 / megabitsPerSecond;
IO.println(String.format("%.0f MB at %.0f Mbps: about %.0f seconds", fileMegabytes, megabitsPerSecond, seconds));
```

🧪 **Try it:** how long does a 4 GB game take at 300 Mbps? What if someone forgets the × 8?

## Practice

- Download Time
- Read a BMP Header
