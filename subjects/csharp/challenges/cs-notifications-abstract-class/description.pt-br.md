# Notificações (classe abstrata)

Um aplicativo manda o mesmo tipo de mensagem por três canais. A parte comum, a linha que diz para onde a mensagem vai, é escrita uma vez numa **classe abstrata**; cada canal decide só como formatar o texto.

Escreva uma classe abstrata `Notification`:

- um campo `private readonly` com o destinatário, definido pelo construtor;
- `abstract string Channel()`: `EMAIL`, `SMS` ou `PUSH`;
- `abstract string Format(string text)`: como o canal formata o texto;
- `string Send(string text)`, escrito **uma vez** em `Notification`, que devolve `CANAL to DESTINATÁRIO: texto formatado`.

Depois escreva três subclasses:

| Classe | Channel() | Format(text) |
|---|---|---|
| `Email` | `EMAIL` | o texto como está |
| `Sms` | `SMS` | o texto, se tiver no máximo 16 caracteres; senão os 13 primeiros caracteres seguidos de `...` |
| `Push` | `PUSH` | o texto em maiúsculas |

**Entrada**

- Linha 1: o número de notificações `n`
- Depois `n` linhas: um tipo (`email`, `sms` ou `push`), um destinatário (sem espaços) e o texto (o resto da linha)

**Saída**

O que `Send` devolve para cada notificação, em ordem:

```
EMAIL to ana@example.org: Your order has shipped
SMS to +5511999990000: Your code: 4821
PUSH to bia: MEETING AT 3PM
```

**O que você precisa saber**

- Uma classe abstrata não pode ser criada com `new`, mas pode ter campos e métodos prontos, como o `Send`, ao lado dos `abstract`.
- O construtor de uma subclasse chama o da mãe com `: base(to)` (o `super(to)` do Java).
- `Send` chama `Channel()` e `Format(text)`, e cada objeto roda sua própria versão: a subclasse preenche as lacunas.
