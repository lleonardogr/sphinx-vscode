## In short

Two methods can share a name if their parameters differ in number or types. Java picks the one that matches the call. That's why `System.out.println` accepts an `int`, a `String` or a `double`: its class has several `println` methods, one per type. (`IO.println` has just one, which takes any object: Java wraps the number in an object first.)

<!-- readings -->

## 1. Overloading: same name, different parameters

```java
String describe(int n) {
    return "the number " + n;
}

String describe(String s) {
    return "the text \"" + s + "\"";
}

String describe(int n, String unit) {
    return n + " " + unit;
}

void main() {
    IO.println(describe(7));
    IO.println(describe("seven"));
    IO.println(describe(7, "days"));
}
```

🧪 **Try it:** call `describe(7.5)`: no version takes a `double`. Add one.

## Practice

- Overloaded area()
