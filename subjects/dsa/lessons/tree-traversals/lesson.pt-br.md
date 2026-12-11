## Em resumo

Três **percursos** visitam todos os nós. O **pré-ordem** (nó, esquerda, direita) copia uma árvore; o **em ordem** (esquerda, nó, direita) dá as chaves de uma BST ordenadas; o **pós-ordem** (esquerda, direita, nó) termina os filhos primeiro, que é como uma pasta soma os tamanhos do seu conteúdo.

Uma **trie** é uma árvore de letras: cada caminho a partir da raiz soletra um prefixo, então contar as palavras que começam com "car" leva três passos para baixo. Um conjunto ordenado dá a mesma resposta com um intervalo: as palavras de "car" até "car{" (o `{` vem logo depois do `z`).

- **Recursão numa árvore funda, em forma de corrente,** pode estourar a pilha de chamadas: percorra com um laço.
- **Inserções ordenadas numa BST simples** a transformam numa lista; use `TreeMap` ou embaralhe antes.
- **Esquecer o filho null:** todo método recursivo precisa do caso base `if (n == null)`.
- **Supor que os pais vêm antes dos filhos** num array de pais: se não vierem, preencha as profundidades subindo pelos pais.

<!-- readings -->

## 1. Percursos

```java
record Node(int key, Node left, Node right) {}

void main() {
    Node tree = new Node(5, new Node(3, new Node(1, null, null), new Node(4, null, null)), new Node(8, null, new Node(9, null, null)));
    StringBuilder pre = new StringBuilder(), in = new StringBuilder(), post = new StringBuilder();
    walk(tree, pre, in, post);
    IO.println("pre-order:  " + pre);
    IO.println("in-order:   " + in);
    IO.println("post-order: " + post);
}

void walk(Node n, StringBuilder pre, StringBuilder in, StringBuilder post) {
    if (n == null) return;
    pre.append(n.key()).append(' ');
    walk(n.left(), pre, in, post);
    in.append(n.key()).append(' ');
    walk(n.right(), pre, in, post);
    post.append(n.key()).append(' ');
}
```

🧪 **Experimente:** qual percurso imprimiu as chaves ordenadas, e por quê? Onde está a raiz em cada uma das três linhas?

## Pratique

- Autocompletar
- Tamanho das pastas
