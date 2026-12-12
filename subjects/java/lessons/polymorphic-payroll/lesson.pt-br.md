## Em resumo

Uma subclasse pode **sobrescrever** um método: escrever um método com o mesmo nome e parâmetros, marcado com `@Override`. Aí uma variável do tipo do pai pode guardar qualquer subclasse, e chamar o método roda a versão da classe do **objeto**, escolhida enquanto o programa roda. Isso é **polimorfismo**: uma linha de código, uma resposta diferente para cada tipo de objeto. Os slides acompanham isso.

<!-- readings -->

![Uma List<Animal> guarda um Dog e um Animal; describe() é herdado de Animal e chama sound(), e o Java roda a versão da classe de cada objeto: Au para o Dog, ... para o Animal](dispatch-steps.pt-br.svg)

## 1. Sobrescrita e polimorfismo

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
        return "Au";
    }
}

class Cat extends Animal {
    Cat(String name) {
        super(name);
    }

    @Override
    String sound() {
        return "Miau";
    }
}

void main() {
    List<Animal> zoo = List.of(new Dog("Rex"), new Cat("Mia"), new Animal("Ann"));
    for (Animal a : zoo) {
        IO.println(a.describe());
    }
}
```

🧪 **Experimente:** acrescente uma `Cow` e ponha na lista: o laço não precisa mudar. Depois escreva `sound` errado em Cat, como `Sound`, mantendo o `@Override`, e leia o erro.

## Pratique

- Folha de pagamento (polimorfismo)
