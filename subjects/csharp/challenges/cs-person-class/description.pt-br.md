# Sua primeira classe

Uma **classe** é uma planta, e um **objeto** é algo construído a partir dela. Crie uma classe `Person` e use-a para apresentar várias pessoas.

A classe precisa de:

- dois **atributos**: `string name` e `int age`
- um **construtor** `Person(string name, int age)` que guarda os valores
- um **método** `string Introduce()` que retorna `Hi, I'm <name> and I'm <age> years old.`

**Entrada**

- Linha 1: a quantidade de pessoas `n`
- Próximas `n` linhas: um nome (uma palavra) e uma idade

**Saída**

Uma apresentação por pessoa.

**O que você precisa saber**

- Em C#, os membros de uma classe são **privados** por padrão: escreva `public` no construtor e nos métodos que outro código chama.
- Um construtor tem o nome da classe e nenhum tipo de retorno: `public Person(string name, int age)`.
- `this.name` é o atributo; `name` sozinho é o parâmetro de mesmo nome.
- Num arquivo com instruções de nível superior, as classes vêm **depois** das instruções.
