## Em resumo

Um **método** é um bloco de código com nome. A assinatura diz o que ele devolve, o nome e os parâmetros; `return` entrega um valor de volta. Num arquivo com instruções de nível superior, os métodos (chamados **funções locais**) podem vir depois do código que os chama, e o C# os nomeia em PascalCase.

```csharp
Console.WriteLine(Square(4));             // 16
Console.WriteLine(Greet("Ana"));          // Hi, Ana!

int Square(int n)
{
    return n * n;
}

string Greet(string name, string greeting = "Hi") => $"{greeting}, {name}!";
```

Métodos `void` não devolvem nada. Um parâmetro com `= valor` pode ficar de fora, e `=>` escreve um corpo de uma expressão.

**Cuidado:** um parâmetro é uma **cópia**: mudá-lo dentro do método não muda a variável de quem chamou.

<!-- readings -->

## Vindo do Java?

A mesma ideia, em cada linguagem:

| Java | C# |
|---|---|
| `int square(int n) { … }` (camelCase) | `int Square(int n) { … }` (PascalCase) |
| métodos antes do `main` | funções locais depois das instruções de nível superior |
| sem valores padrão de parâmetro (use sobrecarga) | `string greeting = "Hi"` |
| sem `ref`: os argumentos são sempre cópias | `ref int n` muda a variável de quem chamou |
