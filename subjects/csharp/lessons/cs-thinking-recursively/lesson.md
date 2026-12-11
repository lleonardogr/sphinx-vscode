## In short

To think recursively, assume the method already works for a smaller input and use it: `n! = n × (n − 1)!`. Then add the base case that stops the chain: `1! = 1`. Each call waits on the call stack while the smaller one runs, and the results come back up, as the slides show.

<!-- readings -->

![Fact(3) calls Fact(2), which calls Fact(1); the base case returns 1, then Fact(2) returns 2 and Fact(3) returns 6](recursion-stack-steps.svg)

## 1. Base case and recursive case

```csharp
Console.WriteLine(Fact(3));

long Fact(int n)
{
    Console.WriteLine($"Fact({n}) starts");
    if (n <= 1) return 1;
    long result = n * Fact(n - 1);
    Console.WriteLine($"Fact({n}) returns {result}");
    return result;
}
```

🧪 **Try it:** call `Fact(5)` and follow the lines. What would happen with the base case removed? (Think; don't run it.)

## Practice

- Recursive Factorial
- Recursive Digit Sum
