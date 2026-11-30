## In short

A **`Queue<T>`** is a line: `Enqueue` joins at the back, `Dequeue` leaves from the front (first in, first out). A **`Stack<T>`** is a pile: `Push` puts on top, `Pop` takes from the top (last in, first out). Both have `Peek` to look without removing, and `Count`.

```csharp
var line = new Queue<string>();
line.Enqueue("ana");
line.Enqueue("bia");
Console.WriteLine(line.Dequeue());   // ana
var undo = new Stack<string>();
undo.Push("type a");
undo.Push("type b");
Console.WriteLine(undo.Pop());       // type b
if (line.TryDequeue(out string next)) Console.WriteLine(next);   // bia
```

**Watch out:** `Dequeue`, `Pop` and `Peek` throw on an empty collection; check `Count` or use `TryDequeue` / `TryPop`.

<!-- readings -->

## Coming from Java?

The same idea, in each language:

| Java | C# |
|---|---|
| `Queue<String> q = new ArrayDeque<>();` | `var q = new Queue<string>();` |
| `q.offer(x)` / `q.poll()` (null when empty) | `q.Enqueue(x)` / `q.TryDequeue(out var x)` |
| `Deque<Character> s = new ArrayDeque<>();` | `var s = new Stack<char>();` |
| `s.push(x)` / `s.pop()` / `s.peek()` | `s.Push(x)` / `s.Pop()` / `s.Peek()` |
| `PriorityQueue<E>` | `PriorityQueue<TElement, TPriority>` |
