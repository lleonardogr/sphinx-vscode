## In short

Object-oriented programming rests on four ideas. You've already used the first two a little; this lesson goes through each one.

If any code can change a field, nothing stops an invalid value, such as a thermostat at 500 degrees. Mark the fields `private`: only the class's own methods can touch them. Other code goes through methods that check every change. A method that only reads a field is often called a **getter**.

<!-- readings -->

## 1. The four pillars

```java
class Thermostat {
    private int target = 20;

    void setTarget(int degrees) {
        if (degrees < 10 || degrees > 30) {
            IO.println("Ignored: " + degrees + " is out of range");
            return;
        }
        target = degrees;
    }

    int getTarget() {
        return target;
    }
}

void main() {
    Thermostat t = new Thermostat();
    t.setTarget(23);
    t.setTarget(500);
    IO.println("Target: " + t.getTarget());
}
```

🧪 **Try it:** in `main`, write `t.target = 500;`: it compiles here, because a compact source file wraps everything, `main` included, in one class, and `private` only stops code outside that class. In a separate file, the same line is an error, so always go through `setTarget`. Then add `void warmer()`, which raises the target by 1 but never above 30.

### Try a new case

A seat reservation must keep its previous state when a request exceeds capacity. Predict the two outputs. Add a check that also rejects a negative request.

```java
class Seats {
    private int available = 3;
    void reserve(int n) {
        if (n <= available) available -= n;
    }
    int remaining() { return available; }
}
void main() {
    Seats seats = new Seats();
    seats.reserve(4);
    IO.println(seats.remaining());
    seats.reserve(-1);
    IO.println(seats.remaining());
}
```

## Practice

- Bank Account (Encapsulation)
