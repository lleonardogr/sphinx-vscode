# Coins (enum)

An **enum** is a type with a fixed set of values. In C#, each enum value is a number underneath, and you can choose it: give the enum `Coin` its value in cents for each coin, then count a pile of coins:

| Coin | Cents |
|------|------:|
| `PENNY` | 1 |
| `NICKEL` | 5 |
| `DIME` | 10 |
| `QUARTER` | 25 |

For `quarter dime dime penny`:

```
PENNY x1
DIME x2
QUARTER x1
Total: 46 cents
```

**Input**

One line of coin names separated by spaces, in any mix of uppercase and lowercase.

**Output**

- `Unknown coin: name` for each name that isn't a coin, in input order, as it was written
- then one `COIN xN` line for each coin that appeared, in the enum's order (`PENNY` to `QUARTER`)
- then `Total: N cents`

**Things to know**

- `enum Coin { PENNY = 1, NICKEL = 5 }` sets each value's number; `(int)Coin.NICKEL` is `5`. (Java enums can carry fields and constructors; C# enums are just named numbers.)
- `Enum.GetValues<Coin>()` lists the values in order of their numbers.
- `Enum.TryParse` would also accept a number such as `"5"`, so the starter compares names instead, ignoring case.
