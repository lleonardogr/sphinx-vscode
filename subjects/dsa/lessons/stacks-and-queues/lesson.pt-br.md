## Em resumo

Uma **pilha** devolve o último valor que entrou (o último a entrar é o primeiro a sair): histórico de desfazer, o botão Voltar, conferir colchetes, as chamadas de método de um programa rodando. Uma **fila** devolve o primeiro (o primeiro a entrar é o primeiro a sair): trabalhos de impressão, um balcão de atendimento, a ordem de uma busca em largura. No Java, o `ArrayDeque` é as duas: como pilha `push`, `pop` e `peek`; como fila `offer`, `poll` e `peek`, todos O(1) amortizado. Os slides mostram valores saindo de cada uma.

Uma **pilha monotônica** mantém seus valores em ordem. Aqui, para achar o menor valor mais próximo à esquerda de cada um, a pilha descarta todo valor pelo menos tão grande quanto o novo: esses nunca podem ser a resposta para nada mais à direita. Cada valor é empilhado uma vez e desempilhado no máximo uma vez, então a passada toda é O(n), não O(n²).

<!-- readings -->

![Uma pilha: push A, push B, e o pop tira B. Uma fila: D entra no fundo, e o poll tira A da frente.](stack-and-queue-steps.pt-br.svg)

## 1. Pilha e fila

```java
Deque<String> pilha = new ArrayDeque<>();
pilha.push("A");
pilha.push("B");
pilha.push("C");
IO.println("pilha: " + pilha + ", peek " + pilha.peek() + ", pop " + pilha.pop() + ", agora " + pilha);

Deque<String> fila = new ArrayDeque<>();
fila.offer("A");
fila.offer("B");
fila.offer("C");
IO.println("fila: " + fila + ", peek " + fila.peek() + ", poll " + fila.poll() + ", agora " + fila);
```

🧪 **Experimente:** empilhe 1, 2, 3 e desempilhe duas vezes: o que sobra? Faça o mesmo com uma fila.

## Pratique

- Escalonador round-robin
- Dias mais quentes
