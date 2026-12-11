## Em resumo

Uma **classe abstrata** pode ter estado e código compartilhado: uma `Notification` guarda o destinatário e escreve o `Send` uma vez, chamando um `Format` abstrato que cada canal preenche. Uma **interface** só promete membros, e uma classe pode implementar várias. Use uma classe abstrata para "é um tipo de, e compartilha código"; uma interface para "sabe fazer".

<!-- readings -->

## 1. Classe abstrata ou interface?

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

🧪 **Experimente:** acrescente um canal `Push` que manda o texto em maiúsculas. Dá para chamar `n.Format(...)` no laço? Por que não?

## Pratique

- Notificações (classe abstrata)
