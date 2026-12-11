## In short

A subclass can **override** a method: write a method with the same name and parameters, marked `@Override`. Then a variable of the parent type can hold any subclass, and calling the method runs the version of the **object's** class, chosen while the program runs. That's **polymorphism**: one line of code, a different answer for each kind of object. The slides follow it.

<!-- readings -->

![A List<Animal> holds a Dog and an Animal; describe() is inherited from Animal and calls sound(), and Java runs the version of each object's own class: Woof for the Dog, ... for the Animal](dispatch-steps.svg)

## 1. Overriding and polymorphism

```java
class Animal {
    private final String name;

    Animal(String name) {
        this.name = name;
    }

    String describe() {
        return name + ": " + sound();
    }

    String sound() {
        return "...";
    }
}

class Dog extends Animal {
    Dog(String name) {
        super(name);
    }

    @Override
    String sound() {
        return "Woof";
    }
}

class Cat extends Animal {
    Cat(String name) {
        super(name);
    }

    @Override
    String sound() {
        return "Meow";
    }
}

void main() {
    List<Animal> zoo = List.of(new Dog("Rex"), new Cat("Mia"), new Animal("Ann"));
    for (Animal a : zoo) {
        IO.println(a.describe());
    }
}
```

🧪 **Try it:** add a `Cow` and put it in the list: the loop needs no change. Then misspell `sound` in Cat as `Sound`, keeping `@Override`, and read the error.

## Practice

- Payroll (Polymorphism)
