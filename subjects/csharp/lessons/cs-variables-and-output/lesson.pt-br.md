## Em resumo

Um programa em C# pode ser só as instruções, rodadas de cima para baixo: não precisa de classe nem de método `Main`. `Console.WriteLine(...)` imprime e termina a linha. Uma **variável** é uma caixa com nome para um valor, e o **tipo** diz o que cabe nela: `int` (inteiros), `double` (decimais), `string` (texto), `bool` (verdadeiro ou falso), `char` (um caractere).

```csharp
string name = "Ada";
int year = 1815;
double height = 1.65;
Console.WriteLine("Oi, " + name + "!");
Console.WriteLine($"{name} nasceu em {year} e tinha {height} m");
year = year + 200;
var next = year + 1;          // var: o tipo (int) vem do valor
Console.WriteLine(next);
```

Uma string interpolada, `$"…"`, põe valores dentro do texto, entre chaves.

**Cuidado:** uma variável é criada uma vez, com o tipo (`int year = 1815;`); depois, use só o nome (`year = 2015;`).

<!-- readings -->

## Vindo do Java?

A mesma ideia, em cada linguagem:

| Java | C# |
|---|---|
| `System.out.println(x);` or `IO.println(x);` | `Console.WriteLine(x);` |
| `String name = "Ada";` | `string name = "Ada";` |
| `boolean ok = true;` | `bool ok = true;` |
| `"Total: " + total` | `$"Total: {total}"` |
| `"%.2f".formatted(x)` | `$"{x:F2}"` |
| `void main() { … }` | só as instruções (nível superior) |
