## In short

An **interface** is a contract: a list of members without bodies. A class that implements it (`class Dog : IAnimal`) must provide all of them, and an `IAnimal` variable can then hold any of those classes. C# interface names start with `I`.

```csharp
IAnimal[] zoo = { new Dog(), new Cow() };
foreach (IAnimal a in zoo) Console.WriteLine($"The {a.Name} says {a.Sound()}");

interface IAnimal
{
    string Name { get; }
    string Sound();
}
class Dog : IAnimal
{
    public string Name => "dog";
    public string Sound() => "Woof";
}
class Cow : IAnimal
{
    public string Name => "cow";
    public string Sound() => "Moo";
}
```

An **abstract class** can also hold fields and finished methods. A class inherits from **one** class but can implement **many** interfaces.

**Watch out:** the members a class implements must be `public`.

<!-- readings -->

## Coming from Java?

The same idea, in each language:

| Java | C# |
|---|---|
| `interface Animal` | `interface IAnimal` (names start with I) |
| `class Dog implements Animal` | `class Dog : IAnimal` |
| `class A extends B implements C, D` | `class A : B, C, D` (the class first) |
| `Comparable<T>` / `compareTo` | `IComparable<T>` / `CompareTo` |
