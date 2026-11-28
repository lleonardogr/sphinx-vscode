# Horas de estudo na semana (enum)

Um **`enum`** é um tipo com um conjunto fixo de valores, como os dias da semana. Um **`Dictionary<Day, int>`** pode ligar cada dia às suas horas, e **`Enum.GetValues<Day>()`** lista os dias na ordem em que foram declarados.

O enum `Day` já está escrito. Some as horas estudadas em cada dia.

**Entrada**

- Linha 1: a quantidade de sessões de estudo `n` (pelo menos 1)
- Próximas `n` linhas: um dia (`MONDAY` … `SUNDAY`) e uma quantidade de horas (pelo menos 1)

**Saída**

Os sete dias **na ordem da semana**, com o total de horas de cada um (0 se não houver), e depois o dia com mais horas. Se houver empate, escolha o dia que vem primeiro na semana.

```
MONDAY: 3
TUESDAY: 0
...
SUNDAY: 0
Busiest: WEDNESDAY
```

**O que você precisa saber**

- `enum Day { MONDAY, … }` define o tipo; num arquivo com instruções de nível superior, ele vem **depois** das instruções. (O C# costuma escrever os valores como `Monday`; aqui eles batem com a entrada.)
- `Enum.Parse<Day>(texto)` transforma texto num valor, e imprimir um `Day` imprime seu nome.
- O Java tem o `EnumMap`; em C#, um `Dictionary<Day, int>` resolve, ou um `int[7]` indexado por `(int)day`.
