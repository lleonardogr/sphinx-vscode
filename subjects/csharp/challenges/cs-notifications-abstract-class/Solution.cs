int n = int.Parse(Console.ReadLine());
for (int i = 0; i < n; i++)
{
    string[] parts = Console.ReadLine().Split(' ', 3);
    Notification note = parts[0] switch
    {
        "email" => new Email(parts[1]),
        "sms" => new Sms(parts[1]),
        _ => new Push(parts[1]),
    };
    Console.WriteLine(note.Send(parts[2]));
}

abstract class Notification
{
    private readonly string to;

    protected Notification(string to)
    {
        this.to = to;
    }

    public abstract string Channel();
    public abstract string Format(string text);

    public string Send(string text) => $"{Channel()} to {to}: {Format(text)}";
}

class Email : Notification
{
    public Email(string to) : base(to) { }
    public override string Channel() => "EMAIL";
    public override string Format(string text) => text;
}

class Sms : Notification
{
    public Sms(string to) : base(to) { }
    public override string Channel() => "SMS";
    public override string Format(string text) => text.Length <= 16 ? text : text[..13] + "...";
}

class Push : Notification
{
    public Push(string to) : base(to) { }
    public override string Channel() => "PUSH";
    public override string Format(string text) => text.ToUpperInvariant();
}
