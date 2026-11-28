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
    // TODO: a static field with the next id

    public int Id { get; }
    public string Title { get; }

    public Ticket(string title)
    {
        // TODO: give this ticket the next id
        Title = title;
    }

    // TODO: how many tickets were created
    public static int Count() => 0;
}
