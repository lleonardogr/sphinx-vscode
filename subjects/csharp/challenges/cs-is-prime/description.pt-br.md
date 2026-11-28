# Números primos (método)

Complete o método `IsPrime(int n)` para que ele retorne `true` quando `n` for primo e `false` caso contrário.

Um **número primo** é maior que 1 e só é divisível por 1 e por ele mesmo (2, 3, 5, 7, 11, …).

O código que lê a entrada já está escrito: ele lê vários números e chama o seu método para cada um. **Mude só o `IsPrime`.**

**Entrada**

- Linha 1: quantos números vêm depois, `t`
- Linha 2: `t` inteiros

**Saída**

Para cada número, `<n> is prime` (é primo) ou `<n> is not prime` (não é primo).

**O que você precisa saber**

- Um método pode ter vários `return`: o primeiro alcançado o termina.
- Se `n` tem um divisor, tem um que não passa da raiz quadrada, então `d * d <= n` basta.
- Métodos `bool` costumam ter nome de pergunta: `IsPrime`, `HasDigit`.
