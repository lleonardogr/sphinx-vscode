## Em resumo

Problemas grandes ficam mais fáceis quando cada método faz **um** trabalho e tem um nome claro. Um método pode chamar outro: `Lcm` chama `Gcd`, `Classify` chama `SumOfDivisors`. A **sobrecarga** deixa vários métodos dividirem um nome quando os parâmetros são diferentes; funciona para métodos numa classe, não para funções locais.

```csharp
Console.WriteLine(Lcm(4, 6));            // 12
Console.WriteLine(Shapes.Area(2.0));     // um círculo
Console.WriteLine(Shapes.Area(2.0, 3.0)); // um retângulo

int Gcd(int a, int b) => b == 0 ? a : Gcd(b, a % b);
long Lcm(int a, int b) => (long)a / Gcd(a, b) * b;

static class Shapes
{
    public static double Area(double r) => Math.PI * r * r;
    public static double Area(double w, double h) => w * h;
}
```

**Cuidado:** no código de nível superior, as classes vêm **depois** de todas as instruções.

<!-- readings -->

## Vindo do Java?

A mesma ideia, em cada linguagem:

| Java | C# |
|---|---|
| métodos sobrecarregados ao lado do `main` | sobrecarga só dentro de uma classe: `static class Shapes { … }` |
| `static double area(double r)` | `public static double Area(double r)` |
| `Math.max`, `Math.PI` | `Math.Max`, `Math.PI` |
