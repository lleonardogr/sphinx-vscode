## Em resumo

`collect(...)` é a operação terminal que monta um recipiente com os itens do stream. `Collectors.toSet()` tira os repetidos, `Collectors.toCollection(TreeSet::new)` escolhe o tipo de coleção, e `Collectors.joining(", ", "[", "]")` cola Strings com um separador (e um começo e um fim opcionais).

`Collectors.toMap(funçãoDaChave, funçãoDoValor)` monta um map com uma entrada por item. Dois itens com a mesma chave fazem ele lançar uma `IllegalStateException`, a não ser que um terceiro argumento diga como juntar os valores.

<!-- readings -->

## 1. collect: listas, sets e Strings

```java
List<String> tags = List.of("java", "c", "java", "sql", "c");
Set<String> unique = tags.stream().collect(Collectors.toCollection(TreeSet::new));
IO.println(unique);
String line = tags.stream().distinct().collect(Collectors.joining(" | ", "<", ">"));
IO.println(line);
```

🧪 **Experimente:** junte as tags em maiúsculas, separadas por vírgulas, sem começo nem fim.

## Pratique

- Agrupar palavras por tamanho
