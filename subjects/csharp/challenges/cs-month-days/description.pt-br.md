# Dias do mês (switch como expressão)

Em C#, o `switch` também pode ser uma **expressão** que dá um valor. Primeiro vem o valor testado, depois um braço por caso, `padrão => resultado`; `or` junta vários valores, e `_` aceita todo o resto:

```csharp
int pontos = medalha switch
{
    "gold" => 3,
    "silver" or "bronze" => 1,
    _ => 0,
};
```

Leia o número de um mês e um ano, e imprima quantos dias esse mês tem. Fevereiro tem 29 dias em ano bissexto (divisível por 4 e não por 100, a não ser que também seja por 400) e 28 nos outros. Para um mês fora de 1–12, imprima `Invalid month`.

**Use um switch como expressão (`valor switch { … => … }`).**

**Entrada**

- Linha 1: o mês (um inteiro)
- Linha 2: o ano

**Saída**

O número de dias, ou `Invalid month`.

**O que você precisa saber**

- Num switch como expressão, os braços são separados por vírgulas e tudo termina com `;`.
- Ele precisa dar um valor para qualquer entrada, então precisa de um braço `_ =>` (senão o C# avisa, e um valor sem braço lança uma exceção).
- A regra do ano bissexto, do desafio anterior: `(year % 4 == 0 && year % 100 != 0) || year % 400 == 0`.
