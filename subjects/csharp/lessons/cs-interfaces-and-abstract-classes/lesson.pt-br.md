## Em resumo

Uma **interface** é um contrato: uma lista de membros sem corpo. Uma classe que a implementa (`class Dog : IAnimal`) precisa fornecer todos, e uma variável `IAnimal` pode então guardar qualquer uma dessas classes. Os nomes de interface em C# começam com `I`.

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

Uma **classe abstrata** também pode ter campos e métodos prontos. Uma classe herda de **uma** classe, mas pode implementar **várias** interfaces.

**Cuidado:** os membros que uma classe implementa precisam ser `public`.

<!-- readings -->

## Vindo do Java?

A mesma ideia, em cada linguagem:

| Java | C# |
|---|---|
| `interface Animal` | `interface IAnimal` (os nomes começam com I) |
| `class Dog implements Animal` | `class Dog : IAnimal` |
| `class A extends B implements C, D` | `class A : B, C, D` (a classe primeiro) |
| `Comparable<T>` / `compareTo` | `IComparable<T>` / `CompareTo` |
