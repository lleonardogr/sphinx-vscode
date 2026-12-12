## In short

A method can call other methods. Build small ones that do one thing each, then combine them: the big method reads almost like a sentence.

A method that answers a question returns a `boolean` and is usually named `isSomething` or `hasSomething`. It lets the main code read like a sentence: `if (isLeapYear(y))`. It can `return` as soon as the answer is known.

<!-- readings -->

![daysIn(2023, 2025) calls daysIn for each year, which asks isLeapYear; the answers come back up the call stack and add up to 1096 days](helper-calls-steps.svg)

## 1. Methods that call methods

```java
double circleArea(double radius) {
    return Math.PI * radius * radius;
}

double ringArea(double outer, double inner) {
    return circleArea(outer) - circleArea(inner);
}

void main() {
    IO.println(circleArea(1));
    IO.println(ringArea(3, 2));
}
```

🧪 **Try it:** write `double squareArea(double side)` and use it in a method for the area of a square frame (outer side minus inner side).

## Practice

- GCD and LCM
- Perfect Numbers
