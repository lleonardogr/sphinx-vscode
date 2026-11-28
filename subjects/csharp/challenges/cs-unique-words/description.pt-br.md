# Palavras únicas (HashSet)

Um **`HashSet<string>`** guarda cada valor no máximo uma vez e verifica muito rápido se contém um valor. Use um para analisar uma frase.

As palavras são separadas por um espaço. Ignore maiúsculas e minúsculas (`The` e `the` são a mesma palavra).

**Entrada**

Uma linha de palavras.

**Saída**

```
Unique words: <quantas palavras diferentes>
First repeat: <a primeira palavra que aparece pela segunda vez>
```

Se nenhuma palavra se repete, a segunda linha é `No repeats`.

**O que você precisa saber**

- `HashSet<string>` guarda cada valor uma vez. `Add` devolve `true` quando o valor é novo e `false` quando já estava lá.
- `seen.Count` é quantos valores diferentes ele tem.
- `null` quer dizer "ainda sem valor": `string firstRepeat = null;`.
