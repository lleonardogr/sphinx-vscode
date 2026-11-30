## Em resumo

`+ - * /` funcionam como na matemática, com `*` e `/` antes de `+` e `-`. Entre dois `int`, `/` fica só com a parte inteira e `%` dá o resto. `IO.readln()` lê uma linha como **texto**; `Integer.parseInt` e `Double.parseDouble` a transformam em número.

```java
void main() {
    int minutes = Integer.parseInt(IO.readln());   // digamos 135
    IO.println(minutes / 60 + "h " + minutes % 60 + "min");
    double bill = Double.parseDouble(IO.readln()); // digamos 100
    double each = bill / 3;
    IO.println(String.format("%.2f cada", each));  // 33.33 cada
    IO.println(Math.round(each) + " arredondado");
}
```

`String.format("%.2f", x)` mostra 2 casas decimais; `Math.round` arredonda para o inteiro mais próximo.

**Cuidado:** `7 / 2` é `3`, não `3.5`. Escreva `7 / 2.0` quando precisar das casas decimais.

<!-- readings -->
