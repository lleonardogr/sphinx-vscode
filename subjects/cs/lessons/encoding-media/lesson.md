## In short

An image is a grid of **pixels**, and each pixel usually takes 3 bytes: red, green and blue, from 0 to 255, which is exactly what a hex color like `#FF8800` writes. A Full HD photo has 1920 × 1080 pixels, so about 6 MB before compression.

Sound is stored as **samples**: CDs measure the wave 44,100 times per second, 2 bytes per sample, in 2 channels. Raw media is big, so it is **compressed**: **lossless** compression (PNG, ZIP, run-length encoding) gives back every bit; **lossy** compression (JPEG, MP3) also drops details people barely notice and gets files about ten times smaller.

<!-- readings -->

## 1. Images: pixels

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

🧪 **Try it:** make the grid 5 × 5 with a gradient from black to white. Which character stands for 255?

## Practice

- Run-Length Encoding
- Hex Colors
