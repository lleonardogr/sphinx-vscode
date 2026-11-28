# Quadrados dos pares

O **LINQ** (Language-Integrated Query) processa coleções como um encadeamento de passos, sem laços: *pegue estes números → fique com alguns → transforme → junte o resultado*. Ele é usado em todo lugar no C# moderno (a versão do Java é a Stream API) e é um dos favoritos em entrevistas de emprego.

Leia uma lista de números e imprima os **quadrados dos números pares**, na ordem original, separados por espaços. Se não houver números pares, imprima `(none)`.

**Resolva sem laços `for`, `foreach` ou `while`.**

**Entrada**

Uma linha de inteiros separados por um espaço.

**Saída**

Os quadrados dos números pares, separados por espaços, ou `(none)`.

**O que você precisa saber**

- `Where(condição)` fica com os elementos que passam (o `filter` do Java); `Select(transformação)` muda cada um (o `map` do Java).
- Um método pode ir onde vai uma lambda: `Select(int.Parse)` é `Select(s => int.Parse(s))`.
- O LINQ é preguiçoso: nada acontece até algo pedir os resultados, como `string.Join` ou `ToList()`.
