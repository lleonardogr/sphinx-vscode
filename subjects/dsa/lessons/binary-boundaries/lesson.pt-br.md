## Em resumo

A **busca binária** faz mais do que achar um valor. Em dados ordenados ela acha **fronteiras**, como o primeiro índice cujo valor é ≥ x (o **lower bound**), e duas fronteiras contam tudo num intervalo. Os slides acompanham `lo` e `hi`; aqui `hi` fica uma posição depois do último índice, e essa escolha é mantida em todo lugar.

A busca binária também consegue procurar uma **resposta**. Quando "c funciona?" é não até um certo valor e sim dali em diante, a busca binária acha esse primeiro sim em cerca de 30 conferências, mesmo entre 1 e 10⁹. Aqui: o menor x cujo quadrado alcança um alvo.

<!-- readings -->

![Busca binária do 7 num array ordenado: cada teste corta o intervalo pela metade até achar o 7 no índice 4](binary-search-steps.pt-br.svg)

## 1. Busca binária por fronteiras

```java
int[] a = {2, 4, 4, 4, 7, 9};
IO.println("primeiro >= 4: índice " + lowerBound(a, 4));
IO.println("primeiro > 4:  índice " + lowerBound(a, 5)); // "primeiro > 4" é "primeiro >= 5"
IO.println("quantos 4: " + (lowerBound(a, 5) - lowerBound(a, 4)));
IO.println("primeiro >= 10: índice " + lowerBound(a, 10) + " (depois do fim)");
// Experimente: quantos valores estão entre 3 e 8, inclusive?
```

🧪 **Experimente:** quantos valores estão entre 3 e 8, inclusive? (Dois lower bounds: do 3 e do 9.)

## Pratique

- Janela de log
- Capacidade do caminhão
