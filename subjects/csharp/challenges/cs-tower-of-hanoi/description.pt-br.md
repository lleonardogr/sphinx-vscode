# Torre de Hanói

Há três pinos, `A`, `B` e `C`. O pino `A` tem `n` discos, o maior embaixo. Leve todos para o pino `C`, seguindo duas regras:

1. Mova um disco por vez (o disco do topo de um pino).
2. Nunca coloque um disco maior em cima de um menor.

Os discos são numerados de `1` (o menor) a `n` (o maior). Para `n = 2`:

```
Move disk 1 from A to B
Move disk 2 from A to C
Move disk 1 from B to C
Total moves: 3
```

**Entrada**

O número de discos `n` (1 ≤ n ≤ 10).

**Saída**

Todos os movimentos, em ordem, e depois `Total moves: m`. Use a solução com menos movimentos (`2ⁿ − 1`), que é a que a ideia recursiva abaixo produz.

**O que você precisa saber**

- A recursão serve porque o problema grande contém duas cópias menores dele: tirar `n - 1` discos do caminho e colocá-los de volta por cima.
- O caso base é `n == 0`: nada para mover.
- `Hanoi(n, 'A', 'C', 'B')` se lê "mova n discos de A para C, usando B para ajudar".
