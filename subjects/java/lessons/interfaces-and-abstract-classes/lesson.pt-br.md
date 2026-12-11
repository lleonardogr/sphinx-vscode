## Em resumo

Uma **interface** lista os métodos que uma classe precisa ter, em geral sem código (um método `default` pode trazer um): ela diz *o que* uma classe sabe fazer, não *como*. Uma classe promete ter esses métodos com `implements`, e precisa escrever cada um deles, como `public`. Aí o código pode usar qualquer uma dessas classes pelo tipo da interface, sem saber qual tem em mãos.

<!-- readings -->

## 1. Uma interface é um contrato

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

🧪 **Experimente:** tire o `public` de um `apply` e leia o erro. Depois escreva um terceiro desconto, `HalfPrice`, e ponha na lista.

## Pratique

- Animais (interfaces)
