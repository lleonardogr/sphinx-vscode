## Em resumo

`groupingBy(chave)` sozinho dá listas de itens inteiros. Um **segundo collector** muda o que cada grupo vira: `counting()` para o tamanho, `mapping(f, toList())` para um campo de cada item, `summingInt(f)` ou `averagingDouble(f)` para um total ou uma média. Os slides acompanham um agrupamento.

`partitioningBy(teste)` sempre dá um map com exatamente duas chaves, `true` e `false`: os itens que passam no teste e os que não passam. Como o `groupingBy`, ele aceita um segundo collector.

<!-- readings -->

![groupingBy pega cada cidade, calcula a primeira letra como chave e põe as cidades com a mesma chave na mesma lista; com counting(), cada grupo vira o tamanho dele](grouping-steps.pt-br.svg)

## 1. Agrupando e depois contando ou mapeando

```java
record Sale(String city, String product, int units) {}

void main() {
    List<Sale> sales = List.of(new Sale("Lima", "tea", 3), new Sale("Rome", "tea", 5),
            new Sale("Lima", "cake", 2), new Sale("Lima", "tea", 1));
    IO.println(sales.stream().collect(Collectors.groupingBy(Sale::city, TreeMap::new, Collectors.counting())));
    IO.println(sales.stream().collect(Collectors.groupingBy(Sale::city, TreeMap::new, Collectors.summingInt(Sale::units))));
    IO.println(sales.stream().collect(Collectors.groupingBy(Sale::city, TreeMap::new,
            Collectors.mapping(Sale::product, Collectors.toSet()))));
}
```

🧪 **Experimente:** agrupe pelo produto em vez da cidade, e some as unidades.

## Pratique

- Aprovado ou reprovado (partitioningBy)
- Índice de palavras (flatMap)
