## In short

A **stack** gives back the last value put in (last in, first out): undo history, the Back button, matching brackets, the method calls of a running program. A **queue** gives back the first (first in, first out): print jobs, a help desk, the order of a breadth-first search. In Java, `ArrayDeque` is both: as a stack `push`, `pop` and `peek`; as a queue `offer`, `poll` and `peek`, all amortized O(1). The slides show values leaving each one.

A **monotonic stack** keeps its values in order. Here, to find the nearest smaller value to the left of each one, the stack drops every value that is at least as big as the new one: those can never be the answer for anything further right. Each value is pushed once and popped at most once, so the whole pass is O(n), not O(n²).

<!-- readings -->

![A stack: push A, push B, then pop takes B. A queue: D joins at the back, then poll takes A from the front.](stack-and-queue-steps.svg)

## 1. Stack and queue

```java
Deque<String> stack = new ArrayDeque<>();
stack.push("A");
stack.push("B");
stack.push("C");
IO.println("stack: " + stack + ", peek " + stack.peek() + ", pop " + stack.pop() + ", now " + stack);

Deque<String> queue = new ArrayDeque<>();
queue.offer("A");
queue.offer("B");
queue.offer("C");
IO.println("queue: " + queue + ", peek " + queue.peek() + ", poll " + queue.poll() + ", now " + queue);
```

🧪 **Try it:** push 1, 2, 3 and pop twice: what is left? Do the same with a queue.

## Practice

- Round-Robin Scheduler
- Warmer Days
