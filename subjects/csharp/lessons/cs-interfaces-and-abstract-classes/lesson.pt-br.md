## Em resumo

Uma interface lista o que um tipo sabe fazer, sem dizer como. As classes que a implementam prometem ter cada membro, como `public`. Código escrito com a interface (`IAnimal a`) funciona com qualquer classe que a implemente, mesmo as escritas depois. Os slides mostram o contrato.

<!-- readings -->

![IAnimal lista Name e Sound; Dog e Cow implementam cada um do seu jeito; código que usa um IAnimal funciona com os dois](interface-contract-steps.pt-br.svg)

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

🧪 **Experimente:** acrescente um `Duck`. Depois tire o `Sound()` de `Cow` e leia o erro.

## Pratique

- Animais (interfaces)
