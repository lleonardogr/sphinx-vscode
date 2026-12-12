## In short

Printing an object calls its `toString()` method. Without one you get the class name and a code, like `Pet@1b6d3586`. Write your own to choose the text. `@Override` tells the compiler you're replacing a method every class inherits, and it complains if the name is misspelled.

A `static` field belongs to the **class**, not to each object: there's one copy, shared by all of them, reached through the class name (`Pet.count`). A `static` method doesn't work on an object, so it has no `this`, like `Math.max(3, 7)` or `Integer.parseInt("42")`.

<!-- readings -->

## 1. toString: how an object prints

```java
class Pet {
    private final String name;
    private final int age;

    Pet(String name, int age) {
        this.name = name;
        this.age = age;
    }

    @Override
    public String toString() {
        return name + ", " + age;
    }
}

void main() {
    Pet rex = new Pet("Rex", 3);
    IO.println(rex);
    IO.println("My pet: " + rex);
}
```

🧪 **Try it:** delete the `toString` method and run: that's the default text. Then misspell it as `tostring` with `@Override` still on top and read the error.

## Practice

- Book with toString()
- ID Generator (static)
