## Em resumo

Uma `Queue<T>` atende as coisas na ordem em que chegaram: balcões de atendimento, filas de impressão, tarefas esperando a vez. `Enqueue` põe no fim, `Dequeue` tira da frente, `Peek` olha a frente. Um `foreach` (ou `string.Join`) vai da frente para o fim. Os slides mostram as duas coleções.

<!-- readings -->

![Uma fila ana bia caio perde ana pela frente; uma pilha a b c perde c pelo topo](queue-stack-steps.pt-br.svg)

## 1. Queue: o primeiro a entrar, primeiro a sair

```csharp
var line = new Queue<string>();
line.Enqueue("ana");
line.Enqueue("bia");
line.Enqueue("caio");
Console.WriteLine($"esperando: {string.Join(", ", line)}");
Console.WriteLine($"atendendo {line.Dequeue()}");
Console.WriteLine($"próximo: {line.Peek()}, {line.Count} restam");
while (line.TryDequeue(out string person))
{
    Console.WriteLine($"atendendo {person}");
}
Console.WriteLine(line.Count);
```

🧪 **Experimente:** chame `line.Dequeue()` mais uma vez no fim e leia a exceção.

## Pratique

- Fila de atendimento (Queue)
