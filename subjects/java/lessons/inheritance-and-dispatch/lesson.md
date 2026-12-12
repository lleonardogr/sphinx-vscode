## In short

`class Dog extends Animal` makes Dog a **subclass** of Animal: it inherits Animal's fields and methods, and can add its own. Its constructor builds the Animal part with `super(...)`. Since Java 25, statements may come before it as long as they don't use the object being built (no fields, no methods), but writing `super(...)` first is the usual style, and the one used here. The parent's `private` fields stay private: the subclass reaches them through the parent's methods.

<!-- readings -->

## 1. Inheritance: extends and super

```java
class Animal {
    private final String name;

    Animal(String name) {
        this.name = name;
    }

    String name() {
        return name;
    }
}

class Dog extends Animal {
    private final String breed;

    Dog(String name, String breed) {
        super(name);              // builds the Animal part first
        this.breed = breed;
    }

    String card() {
        return name() + ", a " + breed;   // name() is inherited
    }
}

void main() {
    Dog rex = new Dog("Rex", "beagle");
    IO.println(rex.card());
    IO.println(rex.name());
}
```

🧪 **Try it:** remove the `super(name);` line and read the error. Then, in `card()`, use the field `name` directly instead of `name()`: it's private to Animal.

An abstract class can supply a working method that calls an abstract one. Predict the printed fare, then add a second ticket type.

```java
abstract class Ticket {
    abstract int price();
    String label() { return "$" + price(); }
}
class HalfFare extends Ticket {
    @Override int price() { return 5; }
}
void main() {
    Ticket ticket = new HalfFare();
    IO.println(ticket.label());
}
```

## Practice

- Shapes (Inheritance)
