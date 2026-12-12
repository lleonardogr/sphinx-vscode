## Em resumo

**Sobrecarga** quer dizer vários métodos com o mesmo nome e parâmetros diferentes; o C# escolhe um pelos argumentos. Funções locais não podem ser sobrecarregadas, então ponha as sobrecargas numa classe. Uma `static class` guarda métodos chamados na própria classe: `Shapes.Area(2.0)`. No código de nível superior, a classe vem depois das instruções.

<!-- readings -->

## 1. Sobrecarga numa classe

```csharp
Console.WriteLine($"{Shapes.Area(1.0):F2}");
Console.WriteLine(Shapes.Area(2.0, 3.0));
Console.WriteLine(Shapes.Area(3.0, 4.0, 5.0));

static class Shapes
{
    public static double Area(double radius) => Math.PI * radius * radius;
    public static double Area(double width, double height) => width * height;
    public static double Area(double a, double b, double c)
    {
        double s = (a + b + c) / 2;
        return Math.Sqrt(s * (s - a) * (s - b) * (s - c));
    }
}
```

🧪 **Experimente:** acrescente um quarto `Area` para um quadrado que recebe um lado `int`, e chame `Shapes.Area(3)`: qual roda?

## Pratique

- Area() sobrecarregado
