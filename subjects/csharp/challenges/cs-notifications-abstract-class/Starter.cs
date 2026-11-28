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

// TODO: abstract class Notification, and the subclasses Email, Sms and Push
abstract class Notification
{
    protected Notification(string to) { }
    public string Send(string text) => "";
}

class Email : Notification { public Email(string to) : base(to) { } }
class Sms : Notification { public Sms(string to) : base(to) { } }
class Push : Notification { public Push(string to) : base(to) { } }
