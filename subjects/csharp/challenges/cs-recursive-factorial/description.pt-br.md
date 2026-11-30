# Fatorial recursivo

Um método **recursivo** resolve um problema chamando **a si mesmo** em uma versão menor do problema. O fatorial é o exemplo clássico:

- `0! = 1`
- `n! = n × (n − 1)!`

Então `5! = 5 × 4! = 5 × 4 × 3! = … = 120`. Escreva `factorial` desse jeito, sem laços.

**Entrada**

Um número inteiro `n` (0 ≤ n ≤ 20).

**Saída**

`5! = 120`

**O que você precisa saber**

- Todo método recursivo precisa de um **caso base** que devolve sem chamar a si mesmo; senão ele nunca para (e o C# termina com uma `StackOverflowException`).
- Cada chamada trabalha num problema menor: `Factorial(n - 1)` chega mais perto do caso base.
- Use `long`: 20! é cerca de 2,4 × 10¹⁸.
