## Em resumo

Uma String **nunca muda**: `toUpperCase()`, `trim()` e `replace(...)` devolvem uma String **nova**. Compare textos com `equals`, nunca `==`. `split(" ")` corta uma linha num array de palavras, e `String.join` as cola de volta. Para montar texto num laço, acrescente num **StringBuilder**.

```java
void main() {
    String line = IO.readln().trim();         // digamos "grace brewster hopper"
    String[] words = line.split(" ");
    StringBuilder caps = new StringBuilder();
    for (String w : words) {
        caps.append(Character.toUpperCase(w.charAt(0)));
    }
    IO.println(caps + " " + words.length + " palavras");
    IO.println(String.join("-", words).toUpperCase());
    IO.println(line.equals("grace brewster hopper"));
}
```

**Cuidado:** `line.toUpperCase();` sozinho não muda nada; guarde o resultado: `line = line.toUpperCase();`.

<!-- readings -->
