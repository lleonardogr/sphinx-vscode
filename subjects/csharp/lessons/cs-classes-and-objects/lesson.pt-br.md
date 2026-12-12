## Em resumo

Uma classe descreve o que seus objetos guardam e fazem. Cada `new Person(...)` constrói um objeto separado no heap, e a variável guarda uma seta para ele, como nos arrays. O construtor roda uma vez por objeto. Os slides acompanham duas pessoas.

Uma **propriedade** é lida como um campo, mas é protegida pela classe: `public string Name { get; }` pode ser lida por qualquer um e definida só no construtor; `{ get; private set; }` só pode ser mudada pelos métodos da própria classe. Ela substitui os getters e setters do Java. Uma propriedade calculada, `public int Area => Width * Height;`, roda código cada vez que é lida.

<!-- readings -->

![Cada new constrói uma Person no heap; ana.Birthday muda só a Ana; var same = ana cria uma segunda seta para o mesmo objeto](objects-in-memory-steps.pt-br.svg)

## 1. Uma classe e seus objetos

```csharp
var ana = new Person("Ana", 36);
var bia = new Person("Bia", 20);
ana.Birthday();
Console.WriteLine(ana.Describe());
Console.WriteLine(bia.Describe());

class Person
{
    private string name;
    private int age;

    public Person(string name, int age)
    {
        this.name = name;
        this.age = age;
    }

    public void Birthday() => age++;
    public string Describe() => $"{name} tem {age}";
}
```

🧪 **Experimente:** tire o `public` do `Describe` e leia o erro. Depois tente `Console.WriteLine(ana.age);`.

## Pratique

- Sua primeira classe
- Classe Retângulo
