# Pergunte até ser válido

Um formulário pede a idade do usuário e continua pedindo até a resposta ser válida. A idade precisa ser um número inteiro de `0` a `120`.

Complete `ParseAge`: ele converte o texto e **lança uma `ArgumentException`** quando a idade está fora do intervalo. Depois continue lendo linhas até uma ser válida:

```
Not a number: twenty
Out of range: 130
Age accepted: 25
```

**Entrada**

Uma resposta por linha. Sempre existe uma resposta válida em algum momento; ignore as linhas depois dela. Pode haver espaços em volta de uma resposta.

**Saída**

- `Not a number: texto` quando a linha não é um número inteiro (mostre o texto sem os espaços em volta)
- `Out of range: idade` quando é um número fora de 0 a 120
- `Age accepted: idade` para a primeira resposta válida, e então pare

**O que você precisa saber**

- `throw new ArgumentException("mensagem")` para o método e manda a exceção para quem o chamou; `e.Message` lê a mensagem de volta.
- Os blocos `catch` são tentados em ordem. `int.Parse` lança `FormatException` (não é número) ou `OverflowException` (grande demais para um `int`).
- `while (true)` com um `break` repete até algo mandar parar.
