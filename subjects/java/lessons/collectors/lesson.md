## In short

`collect(...)` is the terminal operation that builds a container from the stream's items. `Collectors.toSet()` drops repeats, `Collectors.toCollection(TreeSet::new)` picks the kind of collection, and `Collectors.joining(", ", "[", "]")` glues Strings with a separator (and an optional start and end).

`Collectors.toMap(keyFunction, valueFunction)` builds a map with one entry per item. Two items with the same key make it throw an `IllegalStateException`, unless a third argument says how to merge their values.

<!-- readings -->

## 1. collect: lists, sets and Strings

```java
List<String> tags = List.of("java", "c", "java", "sql", "c");
Set<String> unique = tags.stream().collect(Collectors.toCollection(TreeSet::new));
IO.println(unique);
String line = tags.stream().distinct().collect(Collectors.joining(" | ", "<", ">"));
IO.println(line);
```

🧪 **Try it:** join the tags in upper case, separated by commas, with no start or end.

## Practice

- Group Words by Length
