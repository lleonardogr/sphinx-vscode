## Em resumo

Uma pilha modela tudo o que se desfaz em ordem inversa: o desfazer de um editor, o Voltar do navegador, chamadas aninhadas. Fazer algo é `push`; desfazer é `pop`, que sempre pega a ação mais recente.

Antes de tirar um item, pergunte `isEmpty()`. Num deque vazio, `poll()` e `peek()` devolvem `null`, enquanto `pop()` e `remove()` lançam uma `NoSuchElementException`. Um laço `while (!fila.isEmpty())` atende todo mundo e para sozinho.

<!-- readings -->

## 1. Uma pilha em ação: desfazer

```java
Deque<String> history = new ArrayDeque<>();
history.push("inicio");
history.push("noticias");
history.push("artigo");
IO.println("agora em " + history.peek());
history.pop();                                  // o botão Voltar
IO.println("de volta a " + history.peek());
IO.println("histórico, topo primeiro: " + history);
```

🧪 **Experimente:** aperte Voltar três vezes. O que `peek()` dá quando o histórico está vazio? E `pop()`?

## Pratique

- Colchetes balanceados (pilha)
