## In short

A program runs its lines from top to bottom. `IO.println(...)` prints and ends the line. A **variable** is a named box for a value, and its **type** says what fits in it: `int` (whole numbers), `double` (decimals), `String` (text), `boolean` (true or false), `char` (one character).

```java
void main() {
    String name = "Ada";
    int year = 1815;
    double height = 1.65;
    IO.println("Hi, " + name + "!");
    IO.println(name + " was born in " + year + " and was " + height + " m tall");
    year = year + 200;
    IO.println(year);
}
```

`+` joins text with any value. Giving a variable a new value replaces the old one.

**Watch out:** a variable is created once, with its type (`int year = 1815;`); after that, use only its name (`year = 2015;`).

<!-- readings -->
