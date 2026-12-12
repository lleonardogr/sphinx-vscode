## In short

`&&` stops at the first `false`, and `||` stops at the first `true`: the rest isn't even evaluated. This is called **short-circuit**, and it protects tests that would fail, such as dividing by zero.

For `String`s, `==` asks whether both variables point to **the same object** in memory, not whether they have the same letters. Two texts with equal letters can be different objects, as happens with text typed by the user. To compare the letters, use `equals`, or `equalsIgnoreCase` to ignore upper and lower case.

<!-- readings -->

## 1. Combining conditions: &&, || and !

```java
int age = 20;
boolean student = true;
IO.println(age >= 18 && student);   // both are true
IO.println(age < 12 || student);    // one is enough
IO.println(!student);               // flipped

int count = 0;
int total = 50;
if (count != 0 && total / count > 5) {
    IO.println("average above 5");
} else {
    IO.println("no data, or a small average");
}
```

🧪 **Try it:** set `student` to `false` and predict the first three lines. Then delete `count != 0 && ` from the `if` and run: the division by zero crashes, because nothing stops it anymore.

## Practice

- Largest of Three
- Leap Year
- Triangle Classifier
- Shipping Cost
