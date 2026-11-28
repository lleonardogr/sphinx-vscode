## In short

A recursive method that makes **two** calls branches like a tree, and the same smaller problems get solved again and again: the time can explode. **Memoization** stores each answer the first time it's computed, in a map or an array, and looks it up before computing again.

```java
Map<Integer, Long> memo = new HashMap<>();

long ways(int n) {                       // ways to climb n steps, 1 or 3 at a time
    if (n < 0) {
        return 0;
    }
    if (n == 0) {
        return 1;
    }
    if (memo.containsKey(n)) {
        return memo.get(n);              // already computed
    }
    long result = ways(n - 1) + ways(n - 3);
    memo.put(n, result);
    return result;
}

void main() {
    IO.println(ways(60));
}
```

**Watch out:** memoization helps only when the same calls repeat; a method that makes one call each time gains nothing from it.

<!-- readings -->
