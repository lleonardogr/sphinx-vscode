## In short

An interface lists what a type can do, without saying how. Classes that implement it promise to have each member, as `public`. Code written against the interface (`IAnimal a`) works with any class that implements it, even ones written later. The slides show the contract.

<!-- readings -->

![IAnimal lists Name and Sound; Dog and Cow each implement them their own way; code that uses an IAnimal works with both](interface-contract-steps.svg)

## 1. Interfaces

```csharp
IAnimal[] zoo = { new Dog(), new Cow() };
foreach (IAnimal a in zoo)
{
    Console.WriteLine($"The {a.Name} says {a.Sound()}!");
}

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

🧪 **Try it:** add a `Duck`. Then remove `Sound()` from `Cow` and read the error.

## Practice

- Animals (Interfaces)
