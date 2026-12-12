## Em resumo

Os computadores guardam texto como números: cada caractere tem um **código**. No **ASCII**, `A` é 65, `a` é 97, o dígito `0` é 48 e o espaço é 32, e cada letra minúscula fica exatamente 32 depois da maiúscula. No Java, um `char` também é um número, então dá para fazer contas com ele.

O ASCII tem só 128 códigos. O **Unicode** numera cada caractere de cada língua, do é ao 😀, com um **ponto de código** como `U+00E9`. O **UTF-8** guarda cada ponto de código em 1 a 4 bytes, mais para os pontos maiores: `A` ocupa 1 byte, `é` 2, `€` 3, `😀` 4. Texto ASCII já é UTF-8 válido, e por isso o UTF-8 é a codificação da web. Os slides codificam um caractere.

<!-- readings -->

![Codificando é, code point U+00E9, em UTF-8: os 11 bits preenchem o padrão 110xxxxx 10xxxxxx, dando os bytes C3 A9](utf8-steps.pt-br.svg)

## 1. Caracteres são números

```java
IO.println((int) 'A');
IO.println((int) 'a');
IO.println('a' - 'A');
IO.println((char) ('A' + 2));
IO.println((int) '0' + " " + (int) ' ');
```

🧪 **Experimente:** transforme `'7'` no número 7 com uma conta. Por que `'7' + 1` imprime 56?

## Pratique

- Inversor de maiúsculas
- Codificador UTF-8
