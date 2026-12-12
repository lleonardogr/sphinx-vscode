## In short

An **interface** lists the methods a class must have, usually without code (a `default` method can bring one): it says *what* a class can do, not *how*. A class promises to have those methods with `implements`, and must write every one of them, as `public`. Code can then use any of those classes through the interface type, without knowing which one it has.

<!-- readings -->

## 1. An interface is a contract

```java
interface Discount {
    double apply(double price);
}

class Percent implements Discount {
    private final int percent;

    Percent(int percent) {
        this.percent = percent;
    }

    public double apply(double price) {
        return price * (100 - percent) / 100;
    }
}

class Fixed implements Discount {
    public double apply(double price) {
        return Math.max(0, price - 10);
    }
}

void main() {
    List<Discount> offers = List.of(new Percent(20), new Fixed());
    for (Discount d : offers) {
        IO.println(d.getClass().getSimpleName() + ": " + d.apply(30));
    }
}
```

🧪 **Try it:** remove `public` from one `apply` and read the error. Then write a third discount, `HalfPrice`, and add it to the list.

## Practice

- Animals (Interfaces)
