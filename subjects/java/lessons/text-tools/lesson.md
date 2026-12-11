## In short

No String method changes the String itself. `toUpperCase()`, `trim()` or `replace(...)` **return a new String**, and the original stays as it was. To keep the result, store it: `name = name.trim();`. The slides show the new objects appearing in the heap.

Compare the letters of two Strings with `equals`, never `==` (which asks whether they're the same object). `equalsIgnoreCase` ignores upper and lower case. `a.compareTo(b)` puts them in dictionary order: negative when `a` comes first, 0 when equal, positive when `a` comes after.

<!-- readings -->

![toUpperCase and + create new String objects in the heap; the variables are pointed at the new ones and the old text is left behind](string-memory-steps.svg)

## 1. A String never changes

```java
String s = "java";
s.toUpperCase();                 // result thrown away
IO.println(s);
String loud = s.toUpperCase();   // stored in another variable
IO.println(s + " " + loud);
s = s + "!";                     // s now points to a new String
IO.println(s);
```

🧪 **Try it:** call `s.replace('a', 'o')` on its own line and print `s`. Then store the result so the change sticks.

## Practice

- Initials
- Title Case
