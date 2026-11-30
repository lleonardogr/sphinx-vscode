var library = new Library();
while (true)
{
    string[] p = Console.ReadLine().Trim().Split(' ', 3);
    switch (p[0])
    {
        case "add": Console.WriteLine(library.Add(p[1], p[2])); break;
        case "join": Console.WriteLine(library.Join(p[1])); break;
        case "borrow": Console.WriteLine(library.Borrow(p[1], p[2])); break;
        case "return": Console.WriteLine(library.GiveBack(p[1])); break;
        case "list":
            foreach (string line in library.List()) Console.WriteLine(line);
            break;
        case "exit":
            Console.WriteLine(library.Summary());
            Console.WriteLine("Goodbye!");
            return;
        default: Console.WriteLine("Unknown command"); break;
    }
}

class Book
{
    public string Id { get; }
    public string Title { get; }
    public string Borrower { get; set; }

    public Book(string id, string title)
    {
        Id = id;
        Title = title;
    }
}

class Library
{
    private readonly SortedDictionary<string, Book> books = new(StringComparer.Ordinal);
    private readonly Dictionary<string, int> members = new();

    public string Add(string id, string title)
    {
        if (books.ContainsKey(id)) return $"Book {id} already exists";
        books[id] = new Book(id, title);
        return $"Added book {id}: {title}";
    }

    public string Join(string name)
    {
        if (members.ContainsKey(name)) return $"Member {name} already exists";
        members[name] = 0;
        return $"Member {name} joined";
    }

    public string Borrow(string id, string name)
    {
        if (!books.TryGetValue(id, out Book book)) return $"No book {id}";
        if (!members.ContainsKey(name)) return $"No member {name}";
        if (book.Borrower != null) return $"{book.Title} is already borrowed by {book.Borrower}";
        if (members[name] == 2) return $"{name} has reached the limit of 2 books";
        book.Borrower = name;
        members[name]++;
        return $"{name} borrowed {book.Title}";
    }

    public string GiveBack(string id)
    {
        if (!books.TryGetValue(id, out Book book)) return $"No book {id}";
        if (book.Borrower == null) return $"{book.Title} is not borrowed";
        members[book.Borrower]--;
        book.Borrower = null;
        return $"{book.Title} returned";
    }

    public List<string> List()
    {
        var lines = new List<string>();
        foreach (Book b in books.Values)
        {
            lines.Add($"{b.Id} {b.Title} - " + (b.Borrower == null ? "available" : $"borrowed by {b.Borrower}"));
        }
        if (lines.Count == 0) lines.Add("No books");
        return lines;
    }

    public string Summary() => $"Books: {books.Count}, borrowed: {books.Values.Count(b => b.Borrower != null)}";
}
