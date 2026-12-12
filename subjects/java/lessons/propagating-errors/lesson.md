## In short

An exception that isn't caught where it's thrown leaves that method and goes to the one that called it, then to its caller, and so on, until some `catch` handles it, or it leaves `main` and stops the program. The slides follow one exception up the call stack.

<!-- readings -->

![parseInt throws a NumberFormatException; it leaves every method without a catch until main catches it](exception-steps.svg)

## 1. Exceptions travel up the call stack

```java
int age(String text) {
    IO.println("  age(\"" + text + "\") starts");
    int value = Integer.parseInt(text);     // may throw here
    IO.println("  age ends");               // skipped when it throws
    return value;
}

void main() {
    for (String text : new String[] {"30", "x"}) {
        try {
            IO.println("Age: " + age(text));
        } catch (NumberFormatException e) {
            IO.println("main caught it: " + e.getMessage());
        }
    }
}
```

🧪 **Try it:** move the `try` / `catch` into `age`, returning -1 when it fails: now main never sees the exception. Which place makes more sense?

## Practice

- Robust Calculator
