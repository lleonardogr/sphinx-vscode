## In short

Your own methods can **throw**: `throw new IllegalArgumentException("why")` stops the method when it gets a value it can't work with. The exception travels up to the caller, then its caller, until some `catch` handles it. Your own exception is a class that `extends Exception` (callers must catch it or declare `throws`) or `extends RuntimeException` (they don't have to).

```java
class NegativeAgeException extends Exception {
    NegativeAgeException(int age) {
        super("age can't be negative: " + age);
    }
}

int checkedAge(int age) throws NegativeAgeException {
    if (age < 0) {
        throw new NegativeAgeException(age);
    }
    return age;
}

void main() {
    try {
        IO.println(checkedAge(Integer.parseInt(IO.readln())));
    } catch (NegativeAgeException e) {
        IO.println(e.getMessage());
    }
}
```

**Watch out:** throw where the problem is found, and catch where you know what to do about it.

<!-- readings -->
