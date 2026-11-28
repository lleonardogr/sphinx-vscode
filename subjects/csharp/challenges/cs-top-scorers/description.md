# Top 3 Scorers

Build a leaderboard. Each player is a `record Player(string Name, int Score)` (already declared). Print the **top 3** players by score.

- Higher scores come first.
- Players with the **same score** are ordered by name, alphabetically.
- If there are fewer than 3 players, print them all.

**Solve it without `for`, `foreach` or `while` loops.**

**Input**

One line of `name:score` entries separated by single spaces, for example `ana:90 bruno:75 carla:95`.

**Output**

```
1. carla (95)
2. ana (90)
3. bruno (75)
```

**Things to know**

- `Take(3)` keeps at most the first 3 elements (Java's `limit`); with fewer, it keeps them all.
- `Select((element, index) => …)` gives each element with its position, counting from `0`.
- `string.Join("\n", lines)` prints the lines without a loop.
