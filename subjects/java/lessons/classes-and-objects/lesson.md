## In short

So far your values were numbers and text. A **class** lets you create your own kind of value. It describes what each object **knows** (its **fields**, variables inside it) and what it **does** (its **methods**). `new` creates an object from the class, and each object has its own copy of the fields. Use a dot to reach them: `a.count`, `a.add()`.

<!-- readings -->

![new reserves the object in the heap, the constructor fills its fields, rex gets the reference; same = rex shares the object, so a birthday through same shows through rex](constructor-steps.svg)

## 1. A class describes a kind of object

```java
class Counter {
    int count;          // a field: each Counter has its own

    void add() {        // a method: works on this object's field
        count++;
    }
}

void main() {
    Counter a = new Counter();
    Counter b = new Counter();
    a.add();
    a.add();
    b.add();
    IO.println("a: " + a.count + ", b: " + b.count);
}
```

🧪 **Try it:** add a method `void reset()` that puts `count` back to 0, and call it on `a` only.

## Practice

- Your First Class
- Rectangle Class
