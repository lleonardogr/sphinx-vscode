## Em resumo

- **Encapsulamento:** mantenha os dados `private` e mude-os só por métodos que garantem as regras.
- **Herança:** `class Square : Shape` reaproveita e estende uma classe base.
- **Polimorfismo:** uma variável `Shape` guarda qualquer forma, e chamar `Area()` roda a versão certa.
- **Abstração:** uma classe `abstract` diz *o que* toda subclasse sabe fazer, não *como*.

```csharp
Shape[] shapes = { new Circle(1), new Square(2) };
foreach (Shape s in shapes) Console.WriteLine($"{s.Name}: {s.Area():F2}");

abstract class Shape
{
    public abstract string Name { get; }
    public abstract double Area();
}
class Circle(double r) : Shape
{
    public override string Name => "Circle";
    public override double Area() => Math.PI * r * r;
}
class Square(double side) : Shape
{
    public override string Name => "Square";
    public override double Area() => side * side;
}
```

**Cuidado:** em C#, um método só pode ser sobrescrito quando a base o marca como `virtual` ou `abstract`.

<!-- readings -->

## Vindo do Java?

A mesma ideia, em cada linguagem:

| Java | C# |
|---|---|
| `class Square extends Shape` | `class Square : Shape` |
| `super(name)` | `: base(name)` |
| todo método pode ser sobrescrito | só os `virtual` ou `abstract`, com `override` |
| `final` class / method | `sealed` |
| `protected` | `protected` (só subclasses, não o pacote) |
