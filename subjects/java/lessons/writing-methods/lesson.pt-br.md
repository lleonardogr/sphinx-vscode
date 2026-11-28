## Em resumo

Um **método** é um trecho de código com nome que você chama quantas vezes quiser. Os **parâmetros** são os valores de que ele precisa; o `return` devolve a resposta, e a chamada é substituída por ela. Um método `void` não devolve nada: só faz algo, como imprimir.

```java
double discounted(double price, int percent) {
    return price - price * percent / 100;
}

void printLine(int width) {
    IO.println("-".repeat(width));
}

void main() {
    double price = Double.parseDouble(IO.readln());
    printLine(20);
    IO.println("10% de desconto: " + discounted(price, 10));
    double sale = discounted(price, 25);
    IO.println("25% de desconto: " + sale);
}
```

Cada chamada ganha as próprias cópias dos parâmetros: mudar `price` dentro de `discounted` não mudaria o `price` de quem chamou.

**Cuidado:** `discounted(price, 10);` sozinho numa linha calcula a resposta e a joga fora. Imprima ou guarde.

<!-- readings -->
