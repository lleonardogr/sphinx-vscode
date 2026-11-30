## Em resumo

Um **array** guarda um número fixo de valores de um tipo, numerados de 0 a `length - 1`. Você lê ou muda um pelo **índice**: `steps[0]` é o primeiro.

```java
void main() {
    int n = Integer.parseInt(IO.readln());
    String[] parts = IO.readln().trim().split(" ");
    int[] steps = new int[n];
    for (int i = 0; i < n; i++) {
        steps[i] = Integer.parseInt(parts[i]);
    }
    for (int i = 1; i < steps.length; i++) {
        IO.println("Dia " + (i + 1) + ": " + (steps[i] - steps[i - 1]) + " em relação ao anterior");
    }
    for (int s : steps) {
        IO.print(s / 1000 + "k ");
    }
    IO.println();
}
```

`for (int s : steps)` visita cada valor quando você não precisa do índice. `int[] b = a;` não copia: os dois nomes alcançam o mesmo array.

**Cuidado:** o último índice é `length - 1`. `steps[steps.length]` para o programa com uma `ArrayIndexOutOfBoundsException`.

<!-- readings -->
