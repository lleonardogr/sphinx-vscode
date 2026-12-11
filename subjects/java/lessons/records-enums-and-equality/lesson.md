## In short

Many classes just hold data. A **record** writes all the usual code for you from one line: `record Song(String title, int seconds) {}` gives a constructor, the accessors `title()` and `seconds()`, a readable `toString`, and an `equals` and `hashCode` that compare the values. Its fields can't change after creation. You can still add methods inside the braces.

<!-- readings -->

![Two news make two objects even with equal values; assigning shares one object; == compares objects and equals compares values](objects-memory-steps.svg)

## 1. Records: classes for plain data

```java
record Song(String title, int seconds) {
    String length() {
        return seconds / 60 + ":" + String.format("%02d", seconds % 60);
    }
}

void main() {
    Song intro = new Song("Intro", 95);
    IO.println(intro);
    IO.println(intro.title() + " lasts " + intro.length());
}
```

🧪 **Try it:** add a field `String artist` to the record and fix the `new Song(...)` call. Then try `intro.seconds = 10;`: records can't change.

### A closed set of payment results

A sealed interface lists the types that may implement it. Each record carries just the data that its case needs. The switch extracts that data and must cover every permitted type.

Predict the label for a declined payment. Add a third result type and use the compiler feedback to update the switch.

```java
sealed interface Payment permits Approved, Declined {}
record Approved(int cents) implements Payment {}
record Declined(String reason) implements Payment {}

String label(Payment payment) {
    return switch (payment) {
        case Approved(int cents) -> "+" + cents;
        case Declined(String reason) -> reason;
    };
}

void main() {
    IO.println(label(new Approved(250)));
    IO.println(label(new Declined("limit")));
}
```

## Practice

- Points as Records
- Equal Points (equals and hashCode)
