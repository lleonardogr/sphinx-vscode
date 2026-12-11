## In short

An `ArrayDeque` can be used from both ends. As a **queue** (first in, first out, like a line at the bank): `offer` joins at the back, `poll` takes from the front. As a **stack** (last in, first out, like a pile of plates): `push` puts on top, `pop` takes from the top. `peek` looks without removing.

<!-- readings -->

![A stack: push A, push B, then pop takes B. A queue: D joins at the back, then poll takes A from the front.](stack-and-queue-steps.svg)

## 1. Queues and stacks with ArrayDeque

```java
Deque<String> line = new ArrayDeque<>();
line.offer("Ana");
line.offer("Bia");
line.offer("Caio");
IO.println("Served: " + line.poll() + ", waiting: " + line);

Deque<String> plates = new ArrayDeque<>();
plates.push("blue");
plates.push("red");
plates.push("green");
IO.println("Top: " + plates.peek());
IO.println("Taken: " + plates.pop() + ", left: " + plates);
```

🧪 **Try it:** serve everyone in a `while (!line.isEmpty())` loop. Then call `poll()` on the empty queue (it gives `null`) and `pop()` on an empty stack (it throws).

## Practice

- Ticket Queue (ArrayDeque)
