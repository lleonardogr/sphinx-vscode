# Relatório da turma

Leia as notas de uma turma e imprima um relatório, usando **records** e **LINQ** (sem laços). Este teste junta **coleções**, **orientação a objetos** e **LINQ**.

**Entrada**

- Linha 1: `n`, o número de notas (pelo menos 1)
- Depois, `n` linhas `STUDENT COURSE SCORE` (nomes de uma palavra, notas de 0 a 100). Um aluno tem no máximo uma nota por matéria.

**Saída**

1. `Students: s, courses: c`
2. Para cada matéria em ordem alfabética: `COURSE: average A, best NAME (SCORE)`. O best é a maior nota; no empate, o nome que vem primeiro na ordem alfabética.
3. `Top student: NAME (average A)`: a maior média entre todas as notas do aluno; no empate, o nome que vem primeiro na ordem alfabética.
4. `Below 60: nome (COURSE SCORE), …` ordenado pelo aluno e depois pela matéria, ou `Below 60: none`.

As médias têm uma casa decimal.

**Exemplo**

Entrada:

```
5
ana Math 90
bruno Math 45
ana Physics 80
carla Math 90
bruno Physics 70
```

Saída:

```
Students: 3, courses: 2
Math: average 75.0, best ana (90)
Physics: average 75.0, best ana (80)
Top student: carla (average 90.0)
Below 60: bruno (Math 45)
```

**O que você precisa saber**

- Um `record Grade(string Student, string Course, int Score);` guarda uma linha da entrada.
- `Enumerable.Range(0, n).Select(_ => Console.ReadLine())` lê `n` linhas sem laço.
- Nomes e disciplinas são comparados pelos caracteres: passe `StringComparer.Ordinal` para `OrderBy` e `ThenBy`.
