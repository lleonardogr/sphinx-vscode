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
    // TODO: um atributo static com o próximo id

    public int Id { get; }
    public string Title { get; }

    public Ticket(string title)
    {
        // TODO: dê a este ticket o próximo id
        Title = title;
    }

    // TODO: quantos tickets foram criados
    public static int Count() => 0;
}
