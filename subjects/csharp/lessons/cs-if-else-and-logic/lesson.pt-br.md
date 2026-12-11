## Em resumo

Os operadores de comparação são `==` (igual), `!=` (diferente), `<`, `<=`, `>` e `>=`. Cada um dá um `bool`, que você pode guardar ou imprimir. Repare no `==` duplo: um `=` sozinho põe um valor numa variável.

`if (condição) { … }` executa o bloco só quando a condição é verdadeira. Acrescente `else if` para outro teste e `else` para "todo o resto". O C# confere de cima para baixo e executa **só o primeiro** ramo verdadeiro, como mostram os slides.

<!-- readings -->

![Para score 83, o teste score >= 90 é falso, score >= 80 é verdadeiro e imprime B, e o else é pulado](else-if-steps.pt-br.svg)

## 1. Comparações dão true ou false

```csharp
int age = 17;
bool adult = age >= 18;
Console.WriteLine(adult);
Console.WriteLine(age == 17);
Console.WriteLine("ana" == "an" + "a");   // strings são comparadas pelo texto
```

🧪 **Experimente:** mude `age` para 18 e preveja a primeira linha. Depois escreva `if (age = 18)` e leia o erro.

## Pratique

- Par ou ímpar
- Calculadora de conceitos
