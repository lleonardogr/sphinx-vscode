## Em resumo

Uma **classe abstrata** é um pai que não pode ser criado com `new`. Ao contrário de uma interface, ela pode ter **campos, construtores e métodos prontos**, e marca alguns métodos como `abstract`: sem corpo, e toda subclasse precisa escrevê-los. Um desenho comum é um método pronto que faz o trabalho compartilhado e chama o abstrato para a parte que muda. Os slides acompanham isso.

<!-- readings -->

![p.price() roda o price() escrito uma vez na classe abstrata Ticket, que chama o discount() abstrato; StudentTicket fornece 0.5, então o preço é 50.0; new Ticket(...) é recusado porque Ticket é abstrata](template-method-steps.pt-br.svg)

## 1. Classes abstratas

```java
interface Priced {
    double price();
}

abstract class Ticket implements Priced {
    final String event;

    Ticket(String event) {
        this.event = event;
    }

    abstract double discount();             // cada tipo de ingresso decide

    public double price() {                 // o trabalho compartilhado, escrito uma vez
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

🧪 **Experimente:** tente `new Ticket("Show")` e leia o erro. Depois tire o `discount()` de FullTicket: o compilador exige todos os métodos abstratos.

## Pratique

- Notificações (classe abstrata)
