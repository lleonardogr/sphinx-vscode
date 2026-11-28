## Em resumo

Problemas grandes ficam mais fáceis quando você os divide em **métodos pequenos que fazem uma coisa cada**, e depois os combina. Um método que responde uma pergunta de sim ou não devolve um `boolean` e costuma se chamar `isAlgumaCoisa`. Dois métodos podem ter o mesmo nome se os parâmetros forem diferentes: isso é **sobrecarga**.

```java
boolean isLeapYear(int y) {
    return y % 4 == 0 && (y % 100 != 0 || y % 400 == 0);
}

int daysIn(int year) {
    return isLeapYear(year) ? 366 : 365;
}

int daysIn(int from, int to) {           // sobrecarregado: dois anos
    int total = 0;
    for (int y = from; y <= to; y++) {
        total += daysIn(y);
    }
    return total;
}

void main() {
    IO.println(daysIn(2024) + " " + daysIn(2023, 2025));
}
```

**Cuidado:** duas sobrecargas precisam diferir nos parâmetros, não só no tipo de retorno.

<!-- readings -->
