## In short

A String **never changes**: `toUpperCase()`, `trim()` and `replace(...)` return a **new** String. Compare texts with `equals`, never `==`. `split(" ")` cuts a line into an array of words, and `String.join` glues them back. To build text in a loop, append to a **StringBuilder**.

```java
void main() {
    String line = IO.readln().trim();         // say "grace brewster hopper"
    String[] words = line.split(" ");
    StringBuilder caps = new StringBuilder();
    for (String w : words) {
        caps.append(Character.toUpperCase(w.charAt(0)));
    }
    IO.println(caps + " " + words.length + " words");
    IO.println(String.join("-", words).toUpperCase());
    IO.println(line.equals("grace brewster hopper"));
}
```

**Watch out:** `line.toUpperCase();` alone changes nothing; keep the result: `line = line.toUpperCase();`.

<!-- readings -->
