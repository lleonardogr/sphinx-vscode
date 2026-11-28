# Aprovado ou reprovado (ToLookup)

Separe uma turma entre quem foi **aprovado** (nota 60 ou mais) e quem foi **reprovado**, e calcule a média, usando LINQ e sem laços.

Para `ana:72 bruno:45 carla:60`:

```
Passed (2): ana, carla
Failed (1): bruno
Average: 59.0
```

**Entrada**

Uma linha de entradas `nome:nota` separadas por espaços (notas de 0 a 100).

**Saída**

- `Passed (k): nomes` na ordem da entrada, ou `Passed (0): none`
- `Failed (k): nomes` na ordem da entrada, ou `Failed (0): none`
- `Average: x` com uma casa decimal

**O que você precisa saber**

- `ToLookup(s => s.Score >= 60)` agrupa por um `bool`: `groups[true]` e `groups[false]` (o `partitioningBy` do Java). Uma chave sem elementos dá uma sequência vazia.
- Uma função local guarda a regra "nomes ou none" num lugar só.
- Faça a média com `decimal`, para `59.25` imprimir `59.3`, arredondando as metades para cima como a saída esperada.
