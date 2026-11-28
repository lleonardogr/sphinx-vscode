## In short

A **String** is a sequence of characters, numbered from 0. `length()` counts them, `charAt(i)` gives the one at index `i` (a `char`, in single quotes), `indexOf` finds one, and `substring(start, end)` copies a piece, from `start` up to but **not including** `end`.

```java
void main() {
    String email = IO.readln().trim();       // say ada@example.org
    int at = email.indexOf('@');
    IO.println(email.substring(0, at) + " at " + email.substring(at + 1));
    int dots = 0;
    for (int i = 0; i < email.length(); i++) {
        if (email.charAt(i) == '.') {
            dots++;
        }
    }
    IO.println(dots + " dot(s), last char " + email.charAt(email.length() - 1));
}
```

A `char` is a small number, so you compare chars with `==` and `Character.isDigit(c)` or `Character.toUpperCase(c)` answer questions about one.

**Watch out:** the last index is `length() - 1`. `charAt(length())` stops the program with an exception.

<!-- readings -->
