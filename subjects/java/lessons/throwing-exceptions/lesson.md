## In short

Your own methods can throw too. When a method gets a value it can't work with, `throw new IllegalArgumentException("why")` stops it right there, instead of returning a wrong answer. Whoever called it decides what to do, with a `try`.

An exception is an object of a class, so you can create your own for problems specific to your program. Extend `RuntimeException` and callers don't have to catch it. Extend `Exception` and it becomes **checked**: every method that may throw it must say `throws` in its header, and the compiler makes callers deal with it.

<!-- readings -->

## 1. throw: refusing a bad value

```java
double average(int[] values) {
    if (values.length == 0) {
        throw new IllegalArgumentException("no values to average");
    }
    int total = 0;
    for (int v : values) {
        total += v;
    }
    return (double) total / values.length;
}

void main() {
    IO.println(average(new int[] {7, 8, 9}));
    try {
        IO.println(average(new int[] {}));
    } catch (IllegalArgumentException e) {
        IO.println("Couldn't compute: " + e.getMessage());
    }
}
```

🧪 **Try it:** remove the `if` with the `throw` and run: what does the average of nothing give now? Which is better, an exception or a strange number?

## Practice

- Insufficient Funds (Custom Exception)
