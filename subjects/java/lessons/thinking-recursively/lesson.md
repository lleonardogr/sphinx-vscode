## In short

A **recursive** method calls itself, each time on a smaller version of the problem. To say "hip" 3 times, say it once and then say it 2 more times; to say it 0 times, do nothing. That last part, small enough to answer without another call, is the **base case**, and it's what makes the calls stop.

<!-- readings -->

![binary(13) calls binary(6), binary(3) and binary(1); the base case returns "1" and each call adds one digit on the way back: "11", "110", "1101"](recursion-steps.svg)

## 1. A method that calls itself

```java
void cheer(int times) {
    if (times == 0) {              // base case: nothing left
        IO.println("hooray!");
        return;
    }
    IO.println("hip " + times);
    cheer(times - 1);              // the same problem, one smaller
}

void main() {
    cheer(3);
}
```

🧪 **Try it:** swap the two lines `IO.println("hip " + times);` and `cheer(times - 1);`: why do the numbers come out in the opposite order, and after the calls end? Then remove the base case and run: the `StackOverflowError` means the calls never stopped.

## Practice

- Recursive Factorial
- Recursive Digit Sum
