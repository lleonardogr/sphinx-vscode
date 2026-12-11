## In short

A class describes what its objects hold and do. Each `new Person(...)` builds a separate object in the heap, and the variable holds an arrow to it, like arrays. The constructor runs once per object. The slides follow two people.

A **property** reads like a field but is guarded by the class: `public string Name { get; }` can be read by anyone and set only in the constructor; `{ get; private set; }` can be changed only by the class's own methods. It replaces Java's getters and setters. A computed property, `public int Area => Width * Height;`, runs code each time it's read.

<!-- readings -->

![Each new builds a Person in the heap; ana.Birthday changes only Ana; var same = ana makes a second arrow to the same object](objects-in-memory-steps.svg)

## 1. A class and its objects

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
    public string Describe() => $"{name} is {age}";
}
```

🧪 **Try it:** remove `public` from `Describe` and read the error. Then try `Console.WriteLine(ana.age);`.

## Practice

- Your First Class
- Rectangle Class
