# Pass or Fail (ToLookup)

Split a class into students who **passed** (score 60 or more) and who **failed**, and compute the average, using LINQ and no loops.

For `ana:72 bruno:45 carla:60`:

```
Passed (2): ana, carla
Failed (1): bruno
Average: 59.0
```

**Input**

One line of `name:score` entries separated by spaces (scores 0 to 100).

**Output**

- `Passed (k): names` in input order, or `Passed (0): none`
- `Failed (k): names` in input order, or `Failed (0): none`
- `Average: x` with one decimal place

**Things to know**

- `ToLookup(s => s.Score >= 60)` groups by a `bool`: `groups[true]` and `groups[false]` (Java's `partitioningBy`). A key with no elements gives an empty sequence.
- A local function keeps the "names or none" rule in one place.
- Average with `decimal`, so `59.25` prints `59.3`, rounding halves up like the expected output.
