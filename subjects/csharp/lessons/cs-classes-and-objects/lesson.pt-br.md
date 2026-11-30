## Em resumo

Uma **classe** é uma planta; `new` constrói um **objeto** a partir dela. Uma classe junta dados (campos e **propriedades**) com comportamento (métodos). O **construtor** tem o nome da classe e prepara o objeto. Os membros são `private` a não ser que você escreva `public`, então marque o que outro código pode usar.

```csharp
var ana = new Person("Ana", 36);
ana.Birthday();
Console.WriteLine(ana);              // Ana (37)

class Person
{
    public string Name { get; }      // propriedade só de leitura
    public int Age { get; private set; }

    public Person(string name, int age)
    {
        Name = name;
        Age = age;
    }

    public void Birthday() => Age++;
    public override string ToString() => $"{Name} ({Age})";
}
```

**Cuidado:** num arquivo com instruções de nível superior, as classes vêm **depois** das instruções.

<!-- readings -->

## Vindo do Java?

A mesma ideia, em cada linguagem:

| Java | C# |
|---|---|
| `private String name;` + `getName()` | `public string Name { get; }` (uma propriedade) |
| membros são package-private por padrão | membros são `private` por padrão |
| `@Override public String toString()` | `public override string ToString()` |
| `Person p = new Person(...)` | `var p = new Person(...)` or `Person p = new(...)` |
