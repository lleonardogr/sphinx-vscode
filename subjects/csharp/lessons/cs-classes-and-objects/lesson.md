## In short

A **class** is a blueprint; `new` builds an **object** from it. A class bundles data (fields and **properties**) with behaviour (methods). The **constructor** has the class's name and sets the object up. Members are `private` unless you write `public`, so mark what other code may use.

```csharp
var ana = new Person("Ana", 36);
ana.Birthday();
Console.WriteLine(ana);              // Ana (37)

class Person
{
    public string Name { get; }      // read-only property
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

**Watch out:** in a file with top-level statements, classes go **after** the statements.

<!-- readings -->

## Coming from Java?

The same idea, in each language:

| Java | C# |
|---|---|
| `private String name;` + `getName()` | `public string Name { get; }` (a property) |
| members are package-private by default | members are `private` by default |
| `@Override public String toString()` | `public override string ToString()` |
| `Person p = new Person(...)` | `var p = new Person(...)` or `Person p = new(...)` |
