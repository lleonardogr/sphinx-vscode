## In short

`if` runs a block only when its condition is `true`. Conditions compare values with `==`, `!=`, `<`, `<=`, `>` and `>=`, and combine with `&&` (and), `||` (or) and `!` (not).

```java
void main() {
    int age = Integer.parseInt(IO.readln());
    boolean student = IO.readln().equals("yes");
    if (age < 12) {
        IO.println("Child ticket");
    } else if (age >= 65 || student) {
        IO.println("Discount ticket");
    } else {
        IO.println("Full ticket");
    }
}
```

Java tests the `if` and then each `else if`, from top to bottom, and runs only the **first** block whose condition is true.

**Watch out:** the order matters. With `if (age >= 18)` before `if (age >= 65)`, the second test is never reached.

<!-- readings -->
