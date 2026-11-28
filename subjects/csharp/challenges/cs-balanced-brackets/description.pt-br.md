# Colchetes balanceados (pilha)

Uma **pilha** é "o último a entrar é o primeiro a sair", como uma pilha de pratos: você só pode pegar o prato de cima. Pilhas são perfeitas para conferir colchetes.

Um texto está **balanceado** quando cada `(`, `[` e `{` é fechado pelo `)`, `]` ou `}` correspondente, na ordem certa. Os outros caracteres são ignorados.

| Texto | Resultado |
|-------|-----------|
| `([]{})` | Balanceado |
| `([)]` | Não balanceado (fechado na ordem errada) |
| `((` | Não balanceado (nunca fechado) |

**Entrada**

Uma linha de texto.

**Saída**

`Balanced` (balanceado) ou `Not balanced` (não balanceado).

**O que você precisa saber**

- `Stack<char>` é "o último a entrar é o primeiro a sair": `Push` põe no topo, `Pop` tira do topo, `Peek` olha o topo, `Count` diz quantos há.
- `Pop` numa pilha vazia lança uma exceção: confira `stack.Count == 0` antes.
- (O Java usa um `ArrayDeque` como pilha; o C# tem uma classe `Stack<T>`.)
