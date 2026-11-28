# Saudação com variáveis

Leia o **nome** e a **idade** de uma pessoa, guarde em variáveis e imprima uma saudação.

**Entrada**

- Linha 1: um nome (uma única palavra)
- Linha 2: uma idade (um número inteiro)

**Saída**

```
Hello, <nome>!
Next year you will be <idade + 1> years old.
```

**O que você precisa saber**

- Uma variável `string` guarda texto, uma variável `int` guarda um número inteiro.
- `Console.ReadLine()` lê uma linha como `string`, e `int.Parse(texto)` transforma um texto como `"36"` num `int`.
- Uma string interpolada, `$"Hello, {name}!"`, põe valores dentro do texto.
