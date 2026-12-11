## In short

Two nested loops can check every **pair** of items. Starting the inner loop at `i + 1` checks each pair once. When you find what you want, `break` leaves only the inner loop: to stop both, give the outer loop a **label** (`search:`) and write `break search;`, or use a `boolean` flag.

<!-- readings -->

## 1. Checking pairs, and leaving both loops

```java
int[] prices = {12, 5, 30, 8, 20};
int budget = 28;
search:
for (int i = 0; i < prices.length; i++) {
    for (int j = i + 1; j < prices.length; j++) {
        if (prices[i] + prices[j] == budget) {
            IO.println("buy " + prices[i] + " and " + prices[j]);
            break search;            // leaves both loops
        }
    }
}
```

🧪 **Try it:** change `break search;` to `break;`: how many pairs are printed now? Then try a budget no pair reaches.

## Practice

- Primes up to N
