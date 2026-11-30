## Em resumo

Os seus métodos também podem **lançar**: `throw new IllegalArgumentException("motivo")` para o método quando ele recebe um valor com que não consegue trabalhar. A exceção sobe para quem chamou, depois para quem chamou esse, até algum `catch` tratá-la. A sua própria exceção é uma classe que `extends Exception` (quem chama precisa capturá-la ou declarar `throws`) ou `extends RuntimeException` (não precisa).

```java
class NegativeAgeException extends Exception {
    NegativeAgeException(int age) {
        super("a idade não pode ser negativa: " + age);
    }
}

int checkedAge(int age) throws NegativeAgeException {
    if (age < 0) {
        throw new NegativeAgeException(age);
    }
    return age;
}

void main() {
    try {
        IO.println(checkedAge(Integer.parseInt(IO.readln())));
    } catch (NegativeAgeException e) {
        IO.println(e.getMessage());
    }
}
```

**Cuidado:** lance onde o problema é encontrado, e capture onde você sabe o que fazer com ele.

<!-- readings -->
