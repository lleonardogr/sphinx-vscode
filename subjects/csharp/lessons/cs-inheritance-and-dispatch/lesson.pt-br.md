## Em resumo

`class Dog : Animal` herda tudo o que `Animal` tem. O construtor de uma subclasse passa valores para cima com `: base(...)`. Para deixar as subclasses mudarem um método, a base o marca como `virtual` e a subclasse escreve `override`. `base.Method()` chama a versão da mãe.

<!-- readings -->

## 1. Herança e métodos virtual

```csharp
Animal a = new Dog("Rex");
Console.WriteLine(a.Describe());

class Animal
{
    public string Name { get; }
    public Animal(string name) => Name = name;
    public virtual string Sound() => "...";
    public string Describe() => $"{Name} diz {Sound()}";
}

class Dog : Animal
{
    public Dog(string name) : base(name) { }
    public override string Sound() => "Woof";
}
```

🧪 **Experimente:** tire o `virtual` do `Sound` e leia o erro. Depois acrescente um `Cat` com seu próprio `Sound`.

Uma classe abstrata pode fornecer um método que chama outro abstrato. Preveja a tarifa impressa e acrescente um segundo tipo de bilhete.

```csharp
Ticket ticket = new HalfFare();
Console.WriteLine(ticket.Label());

abstract class Ticket {
    public abstract int Price();
    public string Label() => "$" + Price();
}
class HalfFare : Ticket {
    public override int Price() => 5;
}
```

## Pratique

- Formas (herança)
