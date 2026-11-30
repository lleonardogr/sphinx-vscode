# Sort with a Comparison (Lambdas)

A **lambda** is a small function you can pass around like a value: `(a, b) => a - b`. A very common use is telling `Sort`, or LINQ's `OrderBy`, **how** to order elements.

Read people as `name:age` and print them in two orders:

1. **By age**, youngest first; same age, alphabetical.
2. **By name length**, longest first; same length, alphabetical.

For `ana:19 bruno:17 carla:19 di:17`:

```
By age:
  17 bruno
  17 di
  19 ana
  19 carla
By name length:
  bruno
  carla
  ana
  di
```

**Input**

One line of `name:age` entries separated by spaces (lowercase names).

**Output**

As above, with two spaces before each entry.

**Things to know**

- A lambda is written `parameters => result`: `p => p.Age` takes a person and gives their age. (Java writes `->`.)
- `OrderBy(key)` sorts by a key, `ThenBy(key)` breaks ties, and `OrderByDescending` reverses (Java's `Comparator.comparing(…).thenComparing(…)`).
- `list.Sort((a, b) => …)` sorts the list itself with a comparison lambda.
