int n = int.Parse(Console.ReadLine());
var tickets = new List<Ticket>();
for (int i = 0; i < n; i++)
{
    tickets.Add(new Ticket(Console.ReadLine().Trim()));
}
foreach (Ticket t in tickets)
{
    Console.WriteLine($"#{t.Id} {t.Title}");
}
Console.WriteLine($"Tickets created: {Ticket.Count()}");

class Ticket
{
    private static int nextId = 1;

    public int Id { get; }
    public string Title { get; }

    public Ticket(string title)
    {
        Id = nextId++;
        Title = title;
    }

    public static int Count() => nextId - 1;
}
