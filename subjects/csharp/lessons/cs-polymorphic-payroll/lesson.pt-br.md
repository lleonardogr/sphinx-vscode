## Em resumo

Uma variável do tipo base guarda qualquer subclasse, e as chamadas rodam a versão da subclasse: um laço trata círculos, quadrados e triângulos do mesmo jeito. Uma classe `abstract` não pode ser criada com `new`; seus membros `abstract` não têm corpo, e toda subclasse precisa fazer `override` deles. Os slides acompanham uma chamada.

<!-- readings -->

![Uma variável Shape guardando um Circle roda Circle.Area; guardando um Square roda Square.Area; então um laço trata todo tipo de forma](polymorphism-steps.pt-br.svg)

## 1. Polimorfismo e abstração

```csharp
Shape[] shapes = { new Circle(1), new Square(2), new Circle(0.5) };
double total = 0;
foreach (Shape s in shapes)
{
    Console.WriteLine($"{s.Name}: {s.Area():F2}");
    total += s.Area();
}
Console.WriteLine($"total: {total:F2}");

abstract class Shape
{
    public abstract string Name { get; }
    public abstract double Area();
}

class Circle(double radius) : Shape
{
    public override string Name => "Circle";
    public override double Area() => Math.PI * radius * radius;
}

class Square(double side) : Shape
{
    public override string Name => "Square";
    public override double Area() => side * side;
}
```

🧪 **Experimente:** acrescente `new Shape()` ao array e leia o erro. Depois acrescente um `Triangle(double b, double h)`.

## Pratique

- Folha de pagamento (polimorfismo)
