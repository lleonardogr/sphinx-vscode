## Em resumo

Dois métodos podem ter o mesmo nome se os parâmetros forem diferentes em quantidade ou em tipo. O Java escolhe o que combina com a chamada. É por isso que `System.out.println` aceita um `int`, uma `String` ou um `double`: a classe dele tem vários métodos `println`, um por tipo. (O `IO.println` tem um só, que recebe qualquer objeto: o Java embrulha o número num objeto antes.)

<!-- readings -->

## 1. Sobrecarga: mesmo nome, parâmetros diferentes

```java
String describe(int n) {
    return "o número " + n;
}

String describe(String s) {
    return "o texto \"" + s + "\"";
}

String describe(int n, String unit) {
    return n + " " + unit;
}

void main() {
    IO.println(describe(7));
    IO.println(describe("sete"));
    IO.println(describe(7, "dias"));
}
```

🧪 **Experimente:** chame `describe(7.5)`: nenhuma versão recebe `double`. Acrescente uma.

## Pratique

- area() sobrecarregado
