## Em resumo

Um programa roda as linhas de cima para baixo. `IO.println(...)` imprime e termina a linha. Uma **variável** é uma caixa com nome para um valor, e o **tipo** diz o que cabe nela: `int` (inteiros), `double` (decimais), `String` (texto), `boolean` (verdadeiro ou falso), `char` (um caractere).

```java
void main() {
    String name = "Ada";
    int year = 1815;
    double height = 1.65;
    IO.println("Oi, " + name + "!");
    IO.println(name + " nasceu em " + year + " e tinha " + height + " m");
    year = year + 200;
    IO.println(year);
}
```

`+` junta texto com qualquer valor. Dar um valor novo a uma variável substitui o antigo.

**Cuidado:** uma variável é criada uma vez, com o tipo (`int year = 1815;`); depois, use só o nome (`year = 2015;`).

<!-- readings -->
