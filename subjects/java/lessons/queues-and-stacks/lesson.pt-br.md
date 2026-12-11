## Em resumo

Um `ArrayDeque` pode ser usado pelas duas pontas. Como **fila** (o primeiro a entrar é o primeiro a sair, como numa fila de banco): `offer` entra no fim, `poll` tira da frente. Como **pilha** (o último a entrar é o primeiro a sair, como uma pilha de pratos): `push` põe no topo, `pop` tira do topo. `peek` olha sem tirar.

<!-- readings -->

![Uma pilha: push A, push B, e o pop tira B. Uma fila: D entra no fundo, e o poll tira A da frente.](stack-and-queue-steps.pt-br.svg)

## 1. Filas e pilhas com ArrayDeque

```java
Deque<String> line = new ArrayDeque<>();
line.offer("Ana");
line.offer("Bia");
line.offer("Caio");
IO.println("Atendida: " + line.poll() + ", esperando: " + line);

Deque<String> plates = new ArrayDeque<>();
plates.push("azul");
plates.push("vermelho");
plates.push("verde");
IO.println("Topo: " + plates.peek());
IO.println("Tirado: " + plates.pop() + ", sobraram: " + plates);
```

🧪 **Experimente:** atenda todo mundo num laço `while (!line.isEmpty())`. Depois chame `poll()` na fila vazia (devolve `null`) e `pop()` numa pilha vazia (lança uma exceção).

## Pratique

- Fila de atendimento (ArrayDeque)
