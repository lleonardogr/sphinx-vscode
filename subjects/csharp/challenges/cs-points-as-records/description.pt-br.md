# Pontos como records

Um **record** é um jeito curto de escrever uma classe que só guarda dados. Esta linha:

```csharp
record Point(int X, int Y);
```

já dá um construtor, as propriedades `X` e `Y`, e `ToString`, `Equals` (e `==`) e `GetHashCode` prontos. Acrescente dois métodos ao record, entre chaves no lugar do `;`:

- `double DistanceTo(Point other)`: a distância em linha reta entre os dois pontos
- `Point Translate(int dx, int dy)`: um ponto **novo** deslocado de `dx` e `dy`

O código que lê a entrada está pronto. Para os pontos `(1, 2)` e `(4, 6)` deslocados por `3 4` ele imprime:

```
A = Point { X = 1, Y = 2 }
B = Point { X = 4, Y = 6 }
Distance: 5.00
A moved = Point { X = 4, Y = 6 }
A moved equals B: True
```

**Entrada**

- Linha 1: `x1 y1 x2 y2`
- Linha 2: `dx dy`

**O que você precisa saber**

- Um record posicional, `record Point(int X, int Y);`, escreve o construtor, as propriedades, `ToString`, `Equals` e `GetHashCode` para você. Dois records com os mesmos valores são `==`.
- Records não podem ser mudados depois de criados. `p with { X = 5 }` faz uma cópia com um valor trocado.
- Num arquivo com instruções de nível superior, o record vem depois das instruções.
