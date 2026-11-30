## In short

Big problems get easier when you split them into **small methods that do one thing each**, then combine them. A method that answers a yes/no question returns a `boolean` and is usually named `isSomething`. Two methods can share a name if their parameters differ: that's **overloading**.

```java
boolean isLeapYear(int y) {
    return y % 4 == 0 && (y % 100 != 0 || y % 400 == 0);
}

int daysIn(int year) {
    return isLeapYear(year) ? 366 : 365;
}

int daysIn(int from, int to) {           // overloaded: two years
    int total = 0;
    for (int y = from; y <= to; y++) {
        total += daysIn(y);
    }
    return total;
}

void main() {
    IO.println(daysIn(2024) + " " + daysIn(2023, 2025));
}
```

**Watch out:** two overloads must differ in their parameters, not just in the return type.

<!-- readings -->
