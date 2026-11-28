## Em resumo

Quando você compara **um valor** com opções fixas, um **switch** fica mais claro que uma cadeia de `else if`. Uma **expressão** switch dá um valor: cada `case` lista um ou mais valores, `->` dá o resultado, e `default` cobre o resto. O **operador ternário** `condição ? a : b` escolhe um de dois valores.

```java
void main() {
    int day = Integer.parseInt(IO.readln());   // 1 = segunda … 7 = domingo
    String kind = switch (day) {
        case 1, 2, 3, 4, 5 -> "dia útil";
        case 6, 7 -> "fim de semana";
        default -> "dia inválido";
    };
    int items = 3;
    IO.println(kind + ", " + items + (items == 1 ? " item" : " itens"));
}
```

**Cuidado:** num `switch` clássico com `case X:`, um case sem `break` cai no próximo. A forma com seta nunca cai.

<!-- readings -->
