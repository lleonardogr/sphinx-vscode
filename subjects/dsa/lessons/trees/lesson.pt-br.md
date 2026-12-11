## Em resumo

Uma **árvore** é uma hierarquia: uma **raiz**, e todo outro nó tem exatamente um **pai**. Organogramas, pastas, páginas web e as expressões que um compilador lê são árvores. A **profundidade** de um nó é a distância até a raiz, e um nó sem filhos é uma **folha**. Um **array de pais** guarda uma árvore inteira num array: `parent[i]` é o pai do nó i, −1 para a raiz.

Uma **árvore binária de busca** (BST) mantém as chaves menores à esquerda de cada nó e as maiores à direita, então uma busca desce por um caminho só: O(altura). Inserções aleatórias dão uma altura de cerca de 2 log₂ n; inserções ordenadas formam uma corrente de altura n, uma lista ligada lenta. Por isso o `TreeMap` do Java se rebalanceia sozinho. Os slides inserem chaves uma a uma.

<!-- readings -->

![Inserindo 8, 3, 10 e 6 numa árvore binária de busca, e depois buscando o 6 pelo caminho 8, 3, 6](bst-steps.pt-br.svg)

## 1. Raiz, pais e profundidade

```java
int[] pai = {-1, 0, 0, 1, 1, 2, 4, 4}; // o nó 0 é a raiz
int[] profundidade = new int[pai.length];
int[] filhos = new int[pai.length];
for (int i = 1; i < pai.length; i++) {
    profundidade[i] = profundidade[pai[i]] + 1;
    filhos[pai[i]]++;
}
for (int i = 0; i < pai.length; i++) {
    IO.println("nó " + i + ": profundidade " + profundidade[i] + ", filhos " + filhos[i] + (filhos[i] == 0 ? " (uma folha)" : ""));
}
```

🧪 **Experimente:** acrescente o nó 8 com pai 6: qual a profundidade dele? Por que este laço consegue preencher `depth` numa passada? (Aqui cada pai vem antes dos filhos.)

## Pratique

- Organograma
- Construtor de BST
