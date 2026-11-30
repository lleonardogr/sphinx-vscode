# É palíndromo?

Um **palíndromo** é uma palavra que se lê igual de frente para trás e de trás para frente, como `level`, `noon` ou `Racecar`. Leia uma palavra e diga se ela é um. Ignore a diferença entre maiúsculas e minúsculas: `Racecar` conta, porque `racecar` invertido continua `racecar`.

**Entrada**

Uma única palavra.

**Saída**

`Palindrome` (é palíndromo) ou `Not a palindrome` (não é).

**O que você precisa saber**

- `word.ToLower()` faz a comparação ignorar maiúsculas.
- Dois índices andando um em direção ao outro comparam a primeira letra com a última, a segunda com a penúltima, e assim por diante.
- Em C#, strings são comparadas pelas letras com `==`.
