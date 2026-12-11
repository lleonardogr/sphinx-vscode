## Em resumo

Numa String, o problema menor costuma ser **o texto sem o primeiro caractere**: `s.substring(1)`. O caso base é o texto vazio. Num array, não copie: passe um **índice** dizendo onde o resto começa, e o caso base é quando o índice chega ao fim.

Tudo o que um laço faz, a recursão também faz, e vice-versa. A recursão brilha quando o problema é naturalmente **feito de cópias menores de si mesmo**: árvores, pastas dentro de pastas, dividir uma lista ao meio. Para uma contagem ou soma simples, um laço é mais claro, e não enche a pilha de chamadas: milhares de chamadas aninhadas acabam num `StackOverflowError`.

<!-- readings -->

## 1. Recursão em textos e arrays

```java
int vowels(String s) {
    if (s.isEmpty()) {
        return 0;
    }
    int first = "aeiou".indexOf(s.charAt(0)) >= 0 ? 1 : 0;
    return first + vowels(s.substring(1));
}

int sum(int[] a, int from) {
    if (from == a.length) {
        return 0;
    }
    return a[from] + sum(a, from + 1);
}

void main() {
    IO.println(vowels("recursao"));
    IO.println(sum(new int[] {4, 8, 15, 16}, 0));
}
```

🧪 **Experimente:** mude o `sum` para devolver o **maior** valor: o caso base e o passo que combina mudam os dois.

## Pratique

- Palíndromo recursivo
- Torre de Hanói
