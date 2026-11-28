## In short

A **method** is a named piece of code you can call as often as you like. Its **parameters** are the values it needs; `return` sends the answer back, and the call is replaced by it. A `void` method returns nothing: it just does something, such as printing.

```java
double discounted(double price, int percent) {
    return price - price * percent / 100;
}

void printLine(int width) {
    IO.println("-".repeat(width));
}

void main() {
    double price = Double.parseDouble(IO.readln());
    printLine(20);
    IO.println("10% off: " + discounted(price, 10));
    double sale = discounted(price, 25);
    IO.println("25% off: " + sale);
}
```

Each call gets its own copies of the parameters: changing `price` inside `discounted` wouldn't change the caller's `price`.

**Watch out:** `discounted(price, 10);` alone on a line computes the answer and throws it away. Print it or store it.

<!-- readings -->
