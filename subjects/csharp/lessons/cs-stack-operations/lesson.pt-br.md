## Em resumo

Uma `Stack<T>` devolve primeiro o item mais recente: históricos de desfazer, o botão voltar, conferir colchetes. `Push` põe no topo, `Pop` tira do topo, `Peek` olha o topo. Para conferir colchetes, empilhe cada abertura e, a cada fechamento, desempilhe e compare.

<!-- readings -->

## 1. Stack: o último a entrar, primeiro a sair

```csharp
var undo = new Stack<string>();
undo.Push("type hello");
undo.Push("bold");
undo.Push("delete word");
Console.WriteLine($"undo: {undo.Pop()}");
Console.WriteLine($"then: {undo.Peek()}");
string text = "(a[b]c)";
var stack = new Stack<char>();
bool ok = true;
foreach (char c in text)
{
    if (c == '(' || c == '[') stack.Push(c);
    else if (c == ')') ok &= stack.TryPop(out char top) && top == '(';
    else if (c == ']') ok &= stack.TryPop(out char top) && top == '[';
}
Console.WriteLine(ok && stack.Count == 0);
```

🧪 **Experimente:** tente os textos `"(]"`, `"(("` e `")("`: por que cada um falha?

## Pratique

- Colchetes balanceados (pilha)
