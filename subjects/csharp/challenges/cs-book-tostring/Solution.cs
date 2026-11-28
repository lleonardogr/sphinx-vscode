int n = int.Parse(Console.ReadLine());
for (int i = 0; i < n; i++)
{
    string[] parts = Console.ReadLine().Split(';');
    var book = new Book(parts[0], parts[1], int.Parse(parts[2]));
    Console.WriteLine(book);
}

class Book
{
    private readonly string title;
    private readonly string author;
    private readonly int year;

    public Book(string title, string author, int year)
    {
        this.title = title;
        this.author = author;
        this.year = year;
    }

    public override string ToString()
    {
        return $"\"{title}\" by {author} ({year})";
    }
}
