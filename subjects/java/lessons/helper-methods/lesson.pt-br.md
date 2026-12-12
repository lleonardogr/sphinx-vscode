## Em resumo

Um método pode chamar outros métodos. Faça métodos pequenos que fazem uma coisa cada, depois combine-os: o método maior fica quase como uma frase.

Um método que responde uma pergunta devolve um `boolean` e costuma se chamar `isAlgumaCoisa` ou `hasAlgumaCoisa`. Ele deixa o código principal parecido com uma frase: `if (isLeapYear(y))`. Ele pode dar `return` assim que a resposta é conhecida.

<!-- readings -->

![daysIn(2023, 2025) chama daysIn para cada ano, que pergunta ao isLeapYear; as respostas voltam pela pilha de chamadas e somam 1096 dias](helper-calls-steps.pt-br.svg)

## 1. Métodos que chamam métodos

```java
double circleArea(double radius) {
    return Math.PI * radius * radius;
}

double ringArea(double outer, double inner) {
    return circleArea(outer) - circleArea(inner);
}

void main() {
    IO.println(circleArea(1));
    IO.println(ringArea(3, 2));
}
```

🧪 **Experimente:** escreva `double squareArea(double side)` e use-o num método para a área de uma moldura quadrada (lado de fora menos lado de dentro).

## Pratique

- MDC e MMC
- Números perfeitos
