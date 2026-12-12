## In short

A **monotonic deque** does the same for a sliding window: its front is always the window's maximum. Values that can never be the maximum again leave from the back; values that slide out of the window leave from the front. Every index enters and leaves once, so the maximum of every window costs O(n) in total.

Two stacks, one for numbers and one for operators, evaluate expressions like `2 + 3 * 4` with the right precedence: before pushing an operator, apply the ones on the stack that bind at least as tightly.

- **`pop()` on an empty `ArrayDeque`** throws an exception, while `poll()` returns `null`.
- **Using `Stack` or `LinkedList`:** `ArrayDeque` is faster for both stacks and queues.
- **Mixing the ends:** `push`/`pop` work at the front, `offer` adds at the back.
- **Storing values when you need positions:** sliding windows need indexes to know what left the window.

<!-- readings -->

## 1. A monotonic deque for sliding windows

```java
int[] temps = {3, 8, 2, 5, 7, 1, 4};
int k = 3;
Deque<Integer> dq = new ArrayDeque<>();   // indexes; their values decrease from front to back
for (int i = 0; i < temps.length; i++) {
    while (!dq.isEmpty() && temps[dq.peekLast()] <= temps[i]) dq.pollLast();
    dq.offerLast(i);
    if (dq.peekFirst() <= i - k) dq.pollFirst();   // slid out of the window
    if (i >= k - 1) IO.println("window ending at " + i + ": max " + temps[dq.peekFirst()]);
}
```

🧪 **Try it:** try k = 2 and k = 7. Why does the deque store indexes and not values?

## Practice

- Peak Load
- Calculator
