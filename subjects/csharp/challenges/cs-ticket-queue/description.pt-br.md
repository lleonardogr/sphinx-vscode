# Fila de atendimento (Queue)

Simule a fila de um balcão de atendimento. As pessoas são atendidas na ordem em que chegam: **o primeiro a entrar é o primeiro a sair**.

| Comando | Imprime |
|---------|---------|
| `arrive NAME` | `NAME joined at position p` (`p` conta a partir de 1 na frente) |
| `serve` | `Serving NAME` para quem está na frente, que sai da fila, ou `No one waiting` |
| `status` | `Waiting: Ana, Bia` da frente para o fim, ou `Waiting: nobody` |

**Entrada**

- Linha 1: `n`, o número de comandos
- Depois, `n` comandos. Nomes não têm espaços.

**Saída**

Uma linha por comando.

**O que você precisa saber**

- `Queue<string>` é "o primeiro a entrar é o primeiro a sair": `Enqueue` adiciona no fim, `Dequeue` tira da frente, `Peek` olha a frente.
- `TryDequeue(out var x)` devolve `false` numa fila vazia em vez de lançar uma exceção.
- Tirar o primeiro item de uma `List` desloca todos os outros; uma `Queue` não.
