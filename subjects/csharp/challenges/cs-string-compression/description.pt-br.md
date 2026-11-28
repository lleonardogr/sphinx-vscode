# Compressão de texto

Comprima um texto trocando cada sequência de letras repetidas pela letra e quantas vezes ela se repete. `aaaabbbc` vira `a4b3c1`.

A compressão só ajuda quando o resultado fica **menor**. Se o texto comprimido não for menor que o original, imprima o original: `abc` viraria `a1b1c1`, então a resposta é `abc`.

**Entrada**

Uma linha com letras minúsculas (de 1 a 1000).

**Saída**

O texto comprimido, ou o original se comprimir não deixar menor.

**O que você precisa saber**

- Um `StringBuilder` (`using System.Text;`) monta texto pedaço por pedaço sem copiar tudo a cada vez: `sb.Append(c).Append(count)`.
- `sb.Length` é o tamanho atual, e `sb.ToString()` dá a string pronta.
- A última sequência não tem "próxima letra" para terminá-la: trate depois do laço, ou vá uma posição além do fim.
