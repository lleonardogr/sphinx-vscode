## In short

Since a String never changes, `text = text + piece` in a loop creates a new String every round. A `StringBuilder` is a String you **can** change: `append` adds to the end, and `toString()` gives the final String. Use it when you build text piece by piece.

<!-- readings -->

## 1. Building text with StringBuilder

```java
StringBuilder sb = new StringBuilder();
for (int i = 1; i <= 5; i++) {
    if (i > 1) {
        sb.append(", ");
    }
    sb.append(i);
}
String result = sb.toString();
IO.println(result);
```

🧪 **Try it:** remove the `if` and see the extra comma at the start. Then build `"1 4 9 16 25"`, the squares.

## Practice

- Password Checker
- Anagrams
- String Compression
