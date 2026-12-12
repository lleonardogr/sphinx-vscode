## Em resumo

Imprimir um objeto chama o `ToString()` dele; por padrão, imprime o nome da classe. `public override string ToString()` dá a ele um texto útil. Um membro `static` pertence à própria classe, não a cada objeto: um contador `static int` é compartilhado por todos os objetos, e você o alcança pelo nome da classe.

<!-- readings -->

## 1. ToString e static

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

🧪 **Experimente:** tire o `override` do `ToString` e leia o aviso; o que é impresso agora? Depois tire o `static` de `nextId`.

## Pratique

- Livro com ToString()
- Gerador de IDs (static)
