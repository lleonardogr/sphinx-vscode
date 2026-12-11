## Em resumo

Os seus métodos também podem lançar. Quando um método recebe um valor com que não consegue trabalhar, `throw new IllegalArgumentException("motivo")` o interrompe ali mesmo, em vez de devolver uma resposta errada. Quem chamou decide o que fazer, com um `try`.

Uma exceção é um objeto de uma classe, então você pode criar a sua para problemas específicos do seu programa. Estenda `RuntimeException`, e quem chama não é obrigado a capturá-la. Estenda `Exception`, e ela passa a ser **verificada**: todo método que pode lançá-la precisa dizer `throws` no cabeçalho, e o compilador obriga quem chama a tratá-la.

<!-- readings -->

## 1. throw: recusando um valor ruim

```java
double average(int[] values) {
    if (values.length == 0) {
        throw new IllegalArgumentException("nenhum valor para a média");
    }
    int total = 0;
    for (int v : values) {
        total += v;
    }
    return (double) total / values.length;
}

void main() {
    IO.println(average(new int[] {7, 8, 9}));
    try {
        IO.println(average(new int[] {}));
    } catch (IllegalArgumentException e) {
        IO.println("Não deu para calcular: " + e.getMessage());
    }
}
```

🧪 **Experimente:** tire o `if` com o `throw` e rode: o que a média de nada dá agora? O que é melhor, uma exceção ou um número estranho?

## Pratique

- Saldo insuficiente (exceção própria)
