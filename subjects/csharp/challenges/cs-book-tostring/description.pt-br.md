# Livro com ToString()

Quando você imprime um objeto, o C# chama o método `ToString()` dele. Por padrão, isso imprime só o nome da classe, `Book`. **Sobrescreva** esse método para descrever o objeto direito.

Crie uma classe `Book` com os atributos `title`, `author` e `year`, e sobrescreva `ToString()` para que imprimir um livro mostre:

```
"Clean Code" by Robert Martin (2008)
```

Imprima cada livro passando o próprio objeto para o `Console.WriteLine`.

**Entrada**

- Linha 1: a quantidade de livros `n`
- Próximas `n` linhas: `título;autor;ano` (separados por ponto e vírgula; títulos e autores podem ter espaços)

**Saída**

Uma linha por livro, no formato acima.

**O que você precisa saber**

- Toda classe em C# herda `ToString()` de `object`. Substitua com `public override string ToString()`: a palavra `override` é obrigatória.
- `Console.WriteLine(book)` e `$"{book}"` chamam `ToString()` para você.
- Aspas duplas dentro de uma string são escritas `\"`.
