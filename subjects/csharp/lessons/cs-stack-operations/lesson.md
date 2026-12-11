## In short

A `Stack<T>` gives back the most recent item first: undo histories, the back button, matching brackets. `Push` puts on top, `Pop` takes from the top, `Peek` looks at it. To check brackets, push every opener and, at each closer, pop and compare.

<!-- readings -->

## 1. Stack: last in, first out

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

🧪 **Try it:** try the texts `"(]"`, `"(("` and `")("`: why does each one fail?

## Practice

- Balanced Brackets (Stack)
