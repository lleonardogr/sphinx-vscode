## Em resumo

Quando algo dá errado, o Java **lança** uma exceção, e o programa para, a não ser que algum código a **capture**. Ponha o código arriscado no `try`; um bloco `catch` roda só quando o tipo de exceção dele é lançado, e o programa continua depois dele.

```java
void main() {
    String line = IO.readln();
    try {
        int n = Integer.parseInt(line.trim());
        IO.println("100 / " + n + " = " + 100 / n);
    } catch (NumberFormatException e) {
        IO.println("Não é número: " + line);
    } catch (ArithmeticException e) {
        IO.println("Não dá para dividir por zero");
    } finally {
        IO.println("Pronto");                // roda de qualquer jeito
    }
}
```

A mensagem de uma exceção diz o tipo, o problema e a linha: leia antes de mudar o código.

**Cuidado:** um `catch` vazio esconde o problema. Diga sempre o que deu errado.

<!-- readings -->
