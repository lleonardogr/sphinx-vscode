## Em resumo

Uma **`Queue<T>`** é uma fila: `Enqueue` entra no fim, `Dequeue` sai da frente (o primeiro a entrar é o primeiro a sair). Uma **`Stack<T>`** é uma pilha: `Push` põe no topo, `Pop` tira do topo (o último a entrar é o primeiro a sair). As duas têm `Peek` para olhar sem tirar, e `Count`.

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

**Cuidado:** `Dequeue`, `Pop` e `Peek` lançam exceção numa coleção vazia; confira `Count` ou use `TryDequeue` / `TryPop`.

<!-- readings -->

## Vindo do Java?

A mesma ideia, em cada linguagem:

| Java | C# |
|---|---|
| `Queue<String> q = new ArrayDeque<>();` | `var q = new Queue<string>();` |
| `q.offer(x)` / `q.poll()` (null when empty) | `q.Enqueue(x)` / `q.TryDequeue(out var x)` |
| `Deque<Character> s = new ArrayDeque<>();` | `var s = new Stack<char>();` |
| `s.push(x)` / `s.pop()` / `s.peek()` | `s.Push(x)` / `s.Pop()` / `s.Peek()` |
| `PriorityQueue<E>` | `PriorityQueue<TElement, TPriority>` |
