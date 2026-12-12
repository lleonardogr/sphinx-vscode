## In short

An **abstract class** can hold state and shared code: a `Notification` keeps the recipient and writes `Send` once, calling an abstract `Format` that each channel fills in. An **interface** only promises members, and a class can implement many. Use an abstract class for "is a kind of, and shares code"; an interface for "can do".

<!-- readings -->

## 1. Abstract class or interface?

```csharp
Notification[] notes = { new Email("ana@example.org"), new Sms("+55 11 99999-0000") };
foreach (Notification n in notes)
{
    Console.WriteLine(n.Send("Your order has shipped and will arrive soon"));
}

abstract class Notification
{
    private readonly string to;
    protected Notification(string to) => this.to = to;
    protected abstract string Format(string text);
    public string Send(string text) => $"to {to}: {Format(text)}";
}

class Email(string to) : Notification(to)
{
    protected override string Format(string text) => text;
}

class Sms(string to) : Notification(to)
{
    protected override string Format(string text) => text.Length <= 16 ? text : text[..13] + "...";
}
```

🧪 **Try it:** add a `Push` channel that sends the text in uppercase. Can you call `n.Format(...)` from the loop? Why not?

## Practice

- Notifications (Abstract Class)
