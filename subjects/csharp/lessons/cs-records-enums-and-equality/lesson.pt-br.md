## Em resumo

Um **record posicional**, `record Point(int X, int Y);`, é uma classe inteira numa linha: construtor, propriedades só de leitura, um `ToString` legível e igualdade por valor. Records não mudam depois de criados; `with` faz uma cópia com alguns valores trocados. Acrescente métodos entre chaves.

Para uma classe comum, `==` pergunta "o mesmo objeto?". Sobrescreva `Equals(object)` e `GetHashCode()` para comparar por valor, assim `HashSet` e `Dictionary` tratam objetos iguais como um só; `HashCode.Combine(x, y)` monta o hash. Records fazem isso para você. Uma `struct` é um **tipo de valor**: atribuí-la copia o valor inteiro, então não existe objeto compartilhado.

<!-- readings -->

![Dois objetos de classe com os mesmos valores não são iguais, o mesmo objeto é, e dois records com os mesmos valores são iguais](equality-steps.pt-br.svg)

## 1. Records

```csharp
var a = new Point(1, 2);
var b = new Point(4, 6);
Console.WriteLine(a);
Console.WriteLine($"distância: {a.DistanceTo(b)}");
var moved = a with { X = 4, Y = 6 };
Console.WriteLine(moved == b);

record Point(int X, int Y)
{
    public double DistanceTo(Point other) => Math.Sqrt(Math.Pow(other.X - X, 2) + Math.Pow(other.Y - Y, 2));
}
```

🧪 **Experimente:** tente `a.X = 10;` e leia o erro. Depois ponha dois pontos iguais num `HashSet<Point>` e imprima o `Count`.

## Pratique

- Pontos como records
- Pontos iguais (Equals e GetHashCode)
