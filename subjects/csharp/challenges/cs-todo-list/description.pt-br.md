# Lista de tarefas (List<T>)

Arrays têm tamanho fixo. Uma **`List<string>`** cresce e diminui conforme você adiciona e remove itens. Use um para cuidar de uma lista de tarefas.

**Entrada**

- Linha 1: a quantidade de comandos `n`
- Próximas `n` linhas: um comando cada:
  - `add <item>`: adiciona o item (uma palavra) no fim da lista; não imprime nada
  - `remove <item>`: remove a primeira ocorrência do item
  - `count`: quantos itens há na lista
  - `print`: mostra a lista

**Saída**

| Comando | Imprime |
|---------|---------|
| `remove` | `Removed <item>`, ou `<item> not found` |
| `count` | `Items: <tamanho>` |
| `print` | os itens separados por `, `, ou `(empty)` |

**O que você precisa saber**

- `List<string>` é a lista que cresce do C# (o `ArrayList` do Java): `var items = new List<string>();`.
- `Add`, `Remove` (devolve `bool`), `Count`, `Contains` e `items[i]` resolvem quase tudo.
- Um `switch` no comando escolhe o que fazer.
