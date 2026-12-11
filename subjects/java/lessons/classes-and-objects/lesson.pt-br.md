## Em resumo

Até aqui os seus valores eram números e texto. Uma **classe** permite criar o seu próprio tipo de valor. Ela descreve o que cada objeto **sabe** (os **campos**, variáveis dentro dele) e o que ele **faz** (os **métodos**). O `new` cria um objeto a partir da classe, e cada objeto tem a própria cópia dos campos. Use um ponto para alcançá-los: `a.count`, `a.add()`.

<!-- readings -->

![o new reserva o objeto no heap, o construtor preenche os campos, rex recebe a referência; same = rex compartilha o objeto, então um aniversário por same aparece por rex](constructor-steps.pt-br.svg)

## 1. Uma classe descreve um tipo de objeto

```java
class Counter {
    int count;          // um campo: cada Counter tem o seu

    void add() {        // um método: trabalha com o campo deste objeto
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

🧪 **Experimente:** acrescente um método `void reset()` que volta `count` para 0, e chame-o só em `a`.

## Pratique

- Sua primeira classe
- Classe Retângulo
