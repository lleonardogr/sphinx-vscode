## In short

When something goes wrong, Java **throws** an exception, and the program stops unless some code **catches** it. Put the risky code in `try`; a `catch` block runs only when its kind of exception is thrown, and the program goes on after it.

```java
void main() {
    String line = IO.readln();
    try {
        int n = Integer.parseInt(line.trim());
        IO.println("100 / " + n + " = " + 100 / n);
    } catch (NumberFormatException e) {
        IO.println("Not a number: " + line);
    } catch (ArithmeticException e) {
        IO.println("Can't divide by zero");
    } finally {
        IO.println("Done");                 // runs either way
    }
}
```

An exception's message names its kind, the problem and the line: read it before changing code.

**Watch out:** an empty `catch` hides the problem. Always say what went wrong.

<!-- readings -->
