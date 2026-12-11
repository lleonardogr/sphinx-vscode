## In short

Printing an object calls its `ToString()`; by default it prints the class name. `public override string ToString()` gives it a useful text. A `static` member belongs to the class itself, not to each object: a `static int` counter is shared by every object, and you reach it through the class name.

<!-- readings -->

## 1. ToString and static

```csharp
var a = new Ticket("Fix login");
var b = new Ticket("Add dark mode");
Console.WriteLine(a);
Console.WriteLine(b);
Console.WriteLine($"created: {Ticket.Created}");

class Ticket
{
    private static int nextId = 1;
    public static int Created => nextId - 1;
    public int Id { get; }
    public string Title { get; }

    public Ticket(string title)
    {
        Id = nextId++;
        Title = title;
    }

    public override string ToString() => $"#{Id} {Title}";
}
```

🧪 **Try it:** remove `override` from `ToString` and read the warning; what prints now? Then remove `static` from `nextId`.

## Practice

- Book with ToString()
- ID Generator (static)
