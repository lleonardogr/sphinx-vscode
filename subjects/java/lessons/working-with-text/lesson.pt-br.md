## Em resumo

Uma **String** é uma sequência de caracteres, numerados a partir de 0. `length()` conta os caracteres, `charAt(i)` devolve o do índice `i` (um `char`, entre aspas simples), `indexOf` acha um, e `substring(início, fim)` copia um pedaço, de `início` até, **sem incluir**, `fim`.

```java
void main() {
    String email = IO.readln().trim();       // digamos ada@example.org
    int at = email.indexOf('@');
    IO.println(email.substring(0, at) + " em " + email.substring(at + 1));
    int dots = 0;
    for (int i = 0; i < email.length(); i++) {
        if (email.charAt(i) == '.') {
            dots++;
        }
    }
    IO.println(dots + " ponto(s), último char " + email.charAt(email.length() - 1));
}
```

Um `char` é um número pequeno, então você compara chars com `==`, e `Character.isDigit(c)` ou `Character.toUpperCase(c)` respondem perguntas sobre um.

**Cuidado:** o último índice é `length() - 1`. `charAt(length())` para o programa com uma exceção.

<!-- readings -->
