## In short

Some problems split into two smaller copies of themselves. To move `n` disks from A to C: move `n − 1` out of the way to B, move the biggest to C, then move the `n − 1` from B onto it. Trusting the recursive calls makes a hard puzzle a few lines long.

<!-- readings -->

## 1. Two recursive calls: Tower of Hanoi

```csharp
int moves = 0;
Hanoi(3, 'A', 'C', 'B');
Console.WriteLine($"{moves} moves");

void Hanoi(int n, char from, char to, char via)
{
    if (n == 0) return;
    Hanoi(n - 1, from, via, to);
    Console.WriteLine($"disk {n}: {from} -> {to}");
    moves++;
    Hanoi(n - 1, via, to, from);
}
```

🧪 **Try it:** try 1, 2 and 4 disks and compare the move counts with 2ⁿ − 1.

## Practice

- Recursive Palindrome
- Tower of Hanoi
