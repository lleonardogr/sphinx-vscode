## Em resumo

Uma exceção que não é capturada onde foi lançada sai daquele método e vai para quem o chamou, depois para quem chamou esse, e assim por diante, até algum `catch` tratá-la, ou ela sair do `main` e parar o programa. Os slides acompanham uma exceção subindo pela pilha de chamadas.

<!-- readings -->

![parseInt lança uma NumberFormatException; ela sai de cada método sem catch até o main capturá-la](exception-steps.pt-br.svg)

## 1. Exceções sobem pela pilha de chamadas

```java
int age(String text) {
    IO.println("  age(\"" + text + "\") começa");
    int value = Integer.parseInt(text);     // pode lançar aqui
    IO.println("  age termina");            // pulado quando lança
    return value;
}

void main() {
    for (String text : new String[] {"30", "x"}) {
        try {
            IO.println("Idade: " + age(text));
        } catch (NumberFormatException e) {
            IO.println("o main capturou: " + e.getMessage());
        }
    }
}
```

🧪 **Experimente:** mova o `try` / `catch` para dentro de `age`, devolvendo -1 quando falhar: agora o main nunca vê a exceção. Qual lugar faz mais sentido?

## Pratique

- Calculadora robusta
