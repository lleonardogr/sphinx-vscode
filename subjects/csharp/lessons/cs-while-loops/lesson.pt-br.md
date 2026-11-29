## Em resumo

`while (condição)` repete enquanto a condição for verdadeira, testando **antes** de cada volta: use quando você não sabe quantas voltas haverá. `do { … } while (condição);` testa **depois**, então o corpo roda pelo menos uma vez.

```csharp
int n = 1234, digits = 0;
while (n > 0)
{
    n /= 10;       // tira o último dígito
    digits++;
}
Console.WriteLine(digits);   // 4
int number;
do
{
    number = int.Parse(Console.ReadLine());
} while (number != 0);
```

`break` sai de um laço na hora; `continue` pula para a próxima volta.

**Cuidado:** algo dentro do laço precisa mudar a condição, senão ele nunca para.

<!-- readings -->

## Vindo do Java?

A mesma ideia, em cada linguagem:

| Java | C# |
|---|---|
| `while (n > 0) { … }` | `while (n > 0) { … }` (igual) |
| `do { … } while (x != 0);` | `do { … } while (x != 0);` (igual) |
| `break` / `continue` | `break` / `continue` |
