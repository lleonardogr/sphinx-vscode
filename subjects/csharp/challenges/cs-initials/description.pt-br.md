# Iniciais

Transforme um nome completo em iniciais: a primeira letra de cada palavra em **maiúscula**, cada uma seguida de um ponto.

`Ana Lima` vira `A.L.` e `maria clara souza` vira `M.C.S.`.

**Entrada**

Uma linha com um nome de uma ou mais palavras. As palavras são separadas por um ou mais espaços, e a linha pode começar ou terminar com espaços.

**Saída**

As iniciais, como `A.L.`.

**O que você precisa saber**

- `name.Split(' ', StringSplitOptions.RemoveEmptyEntries)` corta a linha nos espaços e descarta os pedaços vazios que espaços a mais deixariam.
- `char.ToUpper(c)` dá a versão maiúscula de um caractere.
- Monte a resposta numa `string` com `+=`, ou com um `StringBuilder` (`using System.Text;`).
