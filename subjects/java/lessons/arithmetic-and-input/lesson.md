## In short

`+ - * /` work as in math, with `*` and `/` before `+` and `-`. Between two `int`s, `/` keeps only the whole part and `%` gives the remainder. `IO.readln()` reads a line as **text**; `Integer.parseInt` and `Double.parseDouble` turn it into a number.

```java
void main() {
    int minutes = Integer.parseInt(IO.readln());   // say 135
    IO.println(minutes / 60 + "h " + minutes % 60 + "min");
    double bill = Double.parseDouble(IO.readln()); // say 100
    double each = bill / 3;
    IO.println(String.format("%.2f each", each));  // 33.33 each
    IO.println(Math.round(each) + " rounded");
}
```

`String.format("%.2f", x)` shows 2 decimals; `Math.round` rounds to the nearest whole number.

**Watch out:** `7 / 2` is `3`, not `3.5`. Write `7 / 2.0` when you need the decimals.

<!-- readings -->
