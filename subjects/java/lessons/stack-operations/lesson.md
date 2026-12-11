## In short

A stack models anything undone in reverse order: an editor's undo, a browser's Back button, nested calls. Doing something is `push`; undoing is `pop`, which always takes the most recent action.

Before taking an item, ask `isEmpty()`. On an empty deque, `poll()` and `peek()` return `null`, while `pop()` and `remove()` throw a `NoSuchElementException`. A `while (!queue.isEmpty())` loop serves everyone and stops by itself.

<!-- readings -->

## 1. A stack in action: undo

```java
Deque<String> history = new ArrayDeque<>();
history.push("home");
history.push("news");
history.push("article");
IO.println("now on " + history.peek());
history.pop();                                  // the Back button
IO.println("back to " + history.peek());
IO.println("history, top first: " + history);
```

🧪 **Try it:** press Back three times. What does `peek()` give when the history is empty? And `pop()`?

## Practice

- Balanced Brackets (Stack)
