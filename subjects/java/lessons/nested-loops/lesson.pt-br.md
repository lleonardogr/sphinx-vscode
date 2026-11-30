## Em resumo

Um laço pode ficar dentro de outro. Para **cada** volta do laço de fora, o de dentro roda **todas** as voltas dele, então com 3 linhas e 4 colunas o corpo de dentro roda 3 × 4 = 12 vezes. O laço de dentro pode depender do contador de fora, o que desenha triângulos e escadas.

```java
void main() {
    for (int row = 1; row <= 3; row++) {
        for (int col = 1; col <= row; col++) {
            IO.print("*");
        }
        IO.println();
    }
    boolean found = false;
    for (int a = 1; a <= 9 && !found; a++) {
        for (int b = a; b <= 9; b++) {
            if (a * b == 24 && a + b == 10) {
                IO.println(a + " e " + b);
                found = true;
                break;
            }
        }
    }
}
```

**Cuidado:** o `break` sai só do laço **de dentro**. Para parar os dois, use um sinalizador, como acima, ou um break rotulado.

<!-- readings -->
