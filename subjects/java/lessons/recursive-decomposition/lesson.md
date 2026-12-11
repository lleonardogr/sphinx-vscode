## In short

For a String, the smaller problem is usually **the text without its first character**: `s.substring(1)`. The base case is the empty text. For an array, don't copy it: pass an **index** saying where the rest starts, and the base case is when the index reaches the end.

Anything a loop does, recursion can do, and the other way round. Recursion shines when the problem is naturally **made of smaller copies of itself**: trees, folders inside folders, splitting a list in halves. For a simple count or a sum, a loop is clearer, and it doesn't fill the call stack: thousands of nested calls end in a `StackOverflowError`.

<!-- readings -->

## 1. Recursion on text and arrays

```java
int vowels(String s) {
    if (s.isEmpty()) {
        return 0;
    }
    int first = "aeiou".indexOf(s.charAt(0)) >= 0 ? 1 : 0;
    return first + vowels(s.substring(1));
}

int sum(int[] a, int from) {
    if (from == a.length) {
        return 0;
    }
    return a[from] + sum(a, from + 1);
}

void main() {
    IO.println(vowels("recursion"));
    IO.println(sum(new int[] {4, 8, 15, 16}, 0));
}
```

🧪 **Try it:** change `sum` to return the **largest** value instead: the base case and the combining step both change.

## Practice

- Recursive Palindrome
- Tower of Hanoi
