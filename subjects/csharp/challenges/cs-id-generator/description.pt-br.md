# Gerador de IDs (static)

Um balcão de atendimento dá um número para cada ticket novo: o primeiro é `#1`, o próximo `#2`, e assim por diante. Complete a classe `Ticket` para que **cada ticket ganhe o próximo id automaticamente** quando for criado, e `Ticket.Count()` diga quantos foram criados.

O código que lê a entrada está pronto. Para três tickets ele imprime:

```
#1 Fix login
#2 Add dark mode
#3 Update docs
Tickets created: 3
```

**Entrada**

- Linha 1: `n`, o número de tickets (0 a 100)
- Depois, `n` linhas, cada uma com o título de um ticket

**O que você precisa saber**

- Um atributo `static` existe uma vez para a classe toda, não uma vez por objeto: é assim que os tickets sabem o próximo número.
- `public int Id { get; }` é uma **propriedade** só de leitura: defina no construtor, leia como `t.Id`. (O Java escreveria um método `getId()`.)
- Um método `static` é chamado na classe: `Ticket.Count()`.
