## In short

An **abstract class** is a parent that can't be created with `new`. Unlike an interface, it can hold **fields, constructors and finished methods**, and it marks some methods `abstract`: no body, and every subclass must write them. A common design is a finished method that does the shared work and calls the abstract one for the part that changes. The slides follow it.

<!-- readings -->

![p.price() runs the price() written once in the abstract class Ticket, which calls the abstract discount(); StudentTicket supplies 0.5, so the price is 50.0; new Ticket(...) is refused because Ticket is abstract](template-method-steps.svg)

## 1. Abstract classes

```java
interface Priced {
    double price();
}

abstract class Ticket implements Priced {
    final String event;

    Ticket(String event) {
        this.event = event;
    }

    abstract double discount();             // each kind of ticket decides

    public double price() {                 // the shared work, written once
        return 100 * (1 - discount());
    }
}

class StudentTicket extends Ticket {
    StudentTicket(String event) {
        super(event);
    }

    double discount() {
        return 0.5;
    }
}

class FullTicket extends Ticket {
    FullTicket(String event) {
        super(event);
    }

    double discount() {
        return 0;
    }
}

void main() {
    List<Ticket> sold = List.of(new StudentTicket("Show"), new FullTicket("Show"));
    for (Ticket t : sold) {
        IO.println(t.event + ": " + t.price());
    }
}
```

🧪 **Try it:** try `new Ticket("Show")` and read the error. Then remove `discount()` from FullTicket: the compiler requires every abstract method.

## Practice

- Notifications (Abstract Class)
