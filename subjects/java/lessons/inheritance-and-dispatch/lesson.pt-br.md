## Em resumo

`class Dog extends Animal` faz Dog ser uma **subclasse** de Animal: ela herda os campos e métodos de Animal e pode acrescentar os seus. O construtor dela monta a parte de Animal com `super(...)`. Desde o Java 25, pode haver instruções antes dele, desde que não usem o objeto em construção (nem campos, nem métodos), mas escrever o `super(...)` primeiro é o estilo comum, e o usado aqui. Os campos `private` do pai continuam privados: a subclasse os alcança pelos métodos do pai.

<!-- readings -->

## 1. Herança: extends e super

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
        super(name);              // monta primeiro a parte de Animal
        this.breed = breed;
    }

    String card() {
        return name() + ", um " + breed;   // name() é herdado
    }
}

void main() {
    Dog rex = new Dog("Rex", "beagle");
    IO.println(rex.card());
    IO.println(rex.name());
}
```

🧪 **Experimente:** tire a linha `super(name);` e leia o erro. Depois, em `card()`, use o campo `name` direto em vez de `name()`: ele é privado de Animal.

Uma classe abstrata pode fornecer um método que chama outro abstrato. Preveja a tarifa impressa e acrescente um segundo tipo de bilhete.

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

## Pratique

- Formas (herança)
