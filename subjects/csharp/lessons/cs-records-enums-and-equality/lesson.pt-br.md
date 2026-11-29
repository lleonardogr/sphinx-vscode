## Em resumo

Um **record** é uma classe para dados: `record Point(int X, int Y);` escreve o construtor, as propriedades, o `ToString` e a **igualdade por valor** (dois pontos com o mesmo X e Y são `==`). Um **enum** dá nome a um conjunto fixo de valores, cada um um número por baixo. Classes comuns comparam por **referência**: dois objetos separados são diferentes, a não ser que você sobrescreva `Equals` e `GetHashCode`.

```csharp
var a = new Point(1, 2);
var b = a with { Y = 5 };          // uma cópia com uma mudança
Console.WriteLine(a == new Point(1, 2));   // True
Console.WriteLine(b);                      // Point { X = 1, Y = 5 }
Coin c = Coin.Dime;
Console.WriteLine((int)c);                 // 10

record Point(int X, int Y);
enum Coin { Penny = 1, Nickel = 5, Dime = 10 }
```

**Cuidado:** um tipo usado como valor de `HashSet` ou chave de `Dictionary` precisa de `Equals` e `GetHashCode` que concordem.

<!-- readings -->

## Vindo do Java?

A mesma ideia, em cada linguagem:

| Java | C# |
|---|---|
| `record Point(int x, int y) {}` imprime `Point[x=1, y=2]` | `record Point(int X, int Y);` imprime `Point { X = 1, Y = 2 }` |
| `p.equals(q)` para records | `p == q` compara os valores |
| enums com campos e construtores | enums são números com nome: `Dime = 10` |
| `equals` / `hashCode`, `Objects.hash(x, y)` | `Equals` / `GetHashCode`, `HashCode.Combine(x, y)` |
| sem tipos de valor próprios | `struct`: copiado na atribuição |
