# Contar vogais

Leia uma linha de texto e conte as **vogais**: `a`, `e`, `i`, `o` e `u`, minúsculas ou maiúsculas. O resto (outras letras, espaços, dígitos, pontuação) não conta. Por exemplo, `Hello World` tem 3 vogais.

**Entrada**

Uma linha de texto.

**Saída**

O número de vogais.

**O que você precisa saber**

- `foreach (char c in text)` visita cada caractere de uma string, em ordem.
- `text.ToLower()` dá uma cópia em minúsculas, então você só precisa conferir cinco vogais.
- `"aeiou".Contains(c)` é verdadeiro quando o caractere `c` está nessa string.
