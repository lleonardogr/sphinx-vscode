## In short

`ToLookup(key)` groups right away and lets you ask for a group by key; a key with no elements gives an empty sequence, not an error. With a `bool` key it splits in two, like Java's `partitioningBy`. `ToDictionary(key, value)` builds a dictionary in one step (keys must be unique).

`SelectMany` turns each element into a sequence and flattens the results into one: sentences into words, lines into `(word, line number)` pairs. Its two-parameter form, `SelectMany((line, i) => …)`, also gives the position, which is how a word index knows the line.

<!-- readings -->

## 1. ToLookup and ToDictionary

```csharp
var students = new[] { ("ana", 72), ("bruno", 45), ("carla", 60) };
var groups = students.ToLookup(s => s.Item2 >= 60);
Console.WriteLine($"passed: {string.Join(", ", groups[true].Select(s => s.Item1))}");
Console.WriteLine($"failed: {string.Join(", ", groups[false].Select(s => s.Item1))}");
var byName = students.ToDictionary(s => s.Item1, s => s.Item2);
Console.WriteLine(byName["carla"]);
```

🧪 **Try it:** make everyone pass: what is `groups[false].Count()`? Then add a second `"ana"` and read what `ToDictionary` says.

## Practice

- Pass or Fail (ToLookup)
- Word Index (SelectMany)
