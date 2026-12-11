## In short

A `Queue<T>` serves things in the order they arrived: help desks, print jobs, tasks waiting their turn. `Enqueue` adds at the back, `Dequeue` removes the front, `Peek` looks at the front. A `foreach` (or `string.Join`) goes from front to back. The slides show both collections.

<!-- readings -->

![A queue ana bia caio loses ana from the front; a stack a b c loses c from the top](queue-stack-steps.svg)

## 1. Queue: first in, first out

```csharp
var line = new Queue<string>();
line.Enqueue("ana");
line.Enqueue("bia");
line.Enqueue("caio");
Console.WriteLine($"waiting: {string.Join(", ", line)}");
Console.WriteLine($"serving {line.Dequeue()}");
Console.WriteLine($"next: {line.Peek()}, {line.Count} left");
while (line.TryDequeue(out string person))
{
    Console.WriteLine($"serving {person}");
}
Console.WriteLine(line.Count);
```

🧪 **Try it:** call `line.Dequeue()` once more at the end and read the exception.

## Practice

- Ticket Queue (Queue)
