## Em resumo

Um laço **for** repete um bloco um número conhecido de vezes. Ele tem três partes: um início que cria o contador, uma condição testada **antes** de cada volta, e uma atualização feita **depois** de cada volta.

```java
void main() {
    int n = Integer.parseInt(IO.readln());
    int total = 0;
    for (int i = 1; i <= n; i++) {
        total += i;
    }
    IO.println("1 + … + " + n + " = " + total);
    for (int i = 10; i > 0; i -= 3) {
        IO.print(i + " ");
    }
    IO.println();
}
```

Uma variável criada **antes** do laço, como `total`, guarda o valor de uma volta para a outra.

**Cuidado:** `for (int i = 0; i < 5; i++)` roda 5 vezes, com `i` de 0 a 4. Com `<=` roda 6.

<!-- readings -->
