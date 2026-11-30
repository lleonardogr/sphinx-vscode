# Letras iniciais maiúsculas

Reescreva uma frase com a **primeira letra de cada palavra maiúscula** e o resto minúsculo.

`the qUICK BROWN fox` vira `The Quick Brown Fox`.

**Entrada**

Uma linha com uma ou mais palavras feitas de letras, separadas por um espaço.

**Saída**

As mesmas palavras com a inicial maiúscula, separadas por um espaço.

**O que você precisa saber**

- `word[..1]` é o texto até a posição 1 (a primeira letra), e `word[1..]` o texto da posição 1 em diante. `word.Substring(1)` faz o mesmo.
- `ToUpper()` e `ToLower()` devolvem uma string nova; não mudam a original.
- `string.Join(" ", words)` cola as palavras de volta com um espaço entre elas.
