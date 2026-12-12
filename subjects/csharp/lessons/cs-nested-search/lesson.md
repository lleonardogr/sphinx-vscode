## In short

The inner loop doesn't have to print: it can **test** each value of the outer loop. To find primes, the outer loop picks each number and the inner loop looks for a divisor, stopping with `break` at the first one.

<!-- readings -->

## 1. An inner loop that tests

```csharp
for (int k = 2; k <= 20; k++)
{
    bool prime = true;
    for (int d = 2; d * d <= k; d++)
    {
        if (k % d == 0)
        {
            prime = false;
            break;
        }
    }
    if (prime) Console.Write(k + " ");
}
```

🧪 **Try it:** print the composite numbers instead. Why is `d * d <= k` enough, and how many inner rounds does 19 need?

## Practice

- Primes up to N
