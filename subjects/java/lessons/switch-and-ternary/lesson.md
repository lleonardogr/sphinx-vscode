## In short

When you compare **one value** against fixed options, a **switch** is clearer than a chain of `else if`. A switch **expression** gives a value: each `case` lists one or more values, `->` gives the result, and `default` covers the rest. The **ternary operator** `condition ? a : b` picks one of two values.

```java
void main() {
    int day = Integer.parseInt(IO.readln());   // 1 = Monday … 7 = Sunday
    String kind = switch (day) {
        case 1, 2, 3, 4, 5 -> "weekday";
        case 6, 7 -> "weekend";
        default -> "not a day";
    };
    int items = 3;
    IO.println(kind + ", " + items + (items == 1 ? " item" : " items"));
}
```

**Watch out:** in a classic `switch` with `case X:`, a case with no `break` falls through into the next one. The arrow form never falls through.

<!-- readings -->
