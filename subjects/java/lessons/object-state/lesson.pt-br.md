## Em resumo

Imprimir um objeto chama o método `toString()` dele. Sem ele você vê o nome da classe e um código, como `Pet@1b6d3586`. Escreva o seu para escolher o texto. O `@Override` avisa o compilador que você está substituindo um método que toda classe herda, e ele reclama se o nome estiver errado.

<!-- readings -->

## 1. toString: como um objeto é impresso

```java
class Pet {
    private final String name;
    private final int age;

    Pet(String name, int age) {
        this.name = name;
        this.age = age;
    }

    @Override
    public String toString() {
        return name + ", " + age;
    }
}

void main() {
    Pet rex = new Pet("Rex", 3);
    IO.println(rex);
    IO.println("Meu pet: " + rex);
}
```

🧪 **Experimente:** apague o método `toString` e rode: esse é o texto padrão. Depois escreva errado, `tostring`, com o `@Override` ainda em cima, e leia o erro.

## Pratique

- Livro com toString()
- Gerador de IDs (static)
