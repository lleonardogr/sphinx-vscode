## Em resumo

Dois padrões aparecem o tempo todo. **Vizinhos:** compare `a[i]` com `a[i - 1]`, começando em `i = 1` para `i - 1` existir. **Um sinalizador:** um `boolean` que começa `false` e vira `true` quando você acha o que procura.

Um array mora no heap, e a variável guarda uma seta para ele. Então `int[] b = a;` não copia os valores: `a` e `b` são **o mesmo array**, e uma mudança por um aparece pelo outro. `a.clone()` faz uma cópia de verdade. Pelo mesmo motivo, `==` pergunta se dois arrays são o mesmo objeto; `Arrays.equals(a, b)` compara os valores.

<!-- readings -->

![Um array mora no heap; atribuí-lo a outra variável o compartilha, enquanto clone faz uma cópia separada](array-memory-steps.pt-br.svg)

## 1. Vizinhos e sinalizadores

```java
int[] steps = {4000, 6500, 6200, 9000, 12000};
for (int i = 1; i < steps.length; i++) {
    int change = steps[i] - steps[i - 1];
    IO.println("Dia " + (i + 1) + ": " + (change >= 0 ? "+" : "") + change);
}

boolean over10k = false;
for (int s : steps) {
    if (s > 10000) {
        over10k = true;
    }
}
IO.println("Algum dia acima de 10.000? " + over10k);
```

🧪 **Experimente:** comece o primeiro laço em `i = 0` e leia a exceção. Depois use a ideia do sinalizador para verificar se **todos** os dias passaram de 3.000 (comece-o em `true`).

### Experimente outro caso

Preveja o conteúdo do array depois da troca. Estenda o exemplo para trocar os dois pares de um array de quatro elementos e experimente um array de comprimento ímpar.

```java
int[] a = {2, 4, 6, 8};
int last = a.length - 1;
int saved = a[0];
a[0] = a[last];
a[last] = saved;
IO.println(Arrays.toString(a));
```

## Pratique

- Inverter um array
- Segundo maior
- Girar um array
