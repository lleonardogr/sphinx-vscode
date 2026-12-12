## In short

`groupingBy(key)` alone gives lists of whole items. A **second collector** changes what each group becomes: `counting()` for its size, `mapping(f, toList())` for one field of each item, `summingInt(f)` or `averagingDouble(f)` for a total or an average. The slides follow a grouping.

`partitioningBy(test)` always gives a map with exactly two keys, `true` and `false`: the items that pass the test and the ones that don't. Like `groupingBy`, it takes a second collector.

<!-- readings -->

![groupingBy takes each city, computes its first letter as the key, and puts cities with the same key in the same list; with counting(), each group becomes its size](grouping-steps.svg)

## 1. Grouping and then counting or mapping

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

🧪 **Try it:** group by product instead of city, and sum the units.

## Practice

- Pass or Fail (partitioningBy)
- Word Index (flatMap)
