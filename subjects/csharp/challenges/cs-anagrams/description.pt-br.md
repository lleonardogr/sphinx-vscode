# Anagramas

Dois textos são **anagramas** quando um usa exatamente as mesmas letras do outro, só que em outra ordem. `listen` e `silent` são anagramas; `aab` e `abb` não, porque a quantidade de `a` e de `b` é diferente.

Maiúsculas e minúsculas contam como a mesma letra, e os espaços são ignorados, então `Dormitory` e `dirty room` são anagramas.

**Entrada**

Duas linhas, cada uma com um texto de letras e espaços.

**Saída**

`Anagrams` ou `Not anagrams`.

**O que você precisa saber**

- `text.ToLower().Replace(" ", "")` dá uma cópia em minúsculas e sem espaços.
- Um `char` pode ser a variável de um laço `for`: `for (char c = 'a'; c <= 'z'; c++)`.
- Ordenar os dois textos também funcionaria, mas aqui conte as letras: sem `Array.Sort` nem `OrderBy`.
