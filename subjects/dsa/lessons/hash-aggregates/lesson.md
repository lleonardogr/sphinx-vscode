## In short

Hash tables replace nested loops that ask "how many?" or "which go together?". **Counting:** `counts.merge(key, 1, Integer::sum)`. **Grouping** by a chosen key: words with the same sorted letters are anagrams, so the sorted letters make a good key.

A **prefix sum** array stores the sum of the first i values, so the sum of `a[i..j]` is `prefix[j + 1] − prefix[i]`, in O(1). With a map of the prefix sums seen so far, one pass finds every range that adds up to a given value.

- **A hash function that sends many keys to one bucket** turns the table into a slow list.
- **Overriding `equals` without `hashCode`:** equal keys end up in different buckets.
- **Changing a key while it's in the map:** it's now in the wrong bucket and can't be found.
- **Relying on a `HashMap`'s order:** use `TreeMap` or `LinkedHashMap` when order matters.

<!-- readings -->

## 1. Counting and grouping

```java
Map<String, List<String>> groups = new TreeMap<>();
for (String word : List.of("listen", "silent", "enlist", "stone", "tones", "cat")) {
    char[] letters = word.toCharArray();
    Arrays.sort(letters);
    groups.computeIfAbsent(new String(letters), k -> new ArrayList<>()).add(word);
}
groups.forEach((key, words) -> IO.println(key + " -> " + words));
```

🧪 **Try it:** add "act" and "notes". What would the key be if you didn't sort the letters?

## Practice

- Anagram Groups
- Longest Streak
- Budget Periods
