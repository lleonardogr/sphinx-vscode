## In short

`int temps[7];` creates 7 ints side by side in memory. You can give the first values in braces: `int temps[7] = {21, 23, 19};` and the **rest start at 0**. With a full list you can leave the size out: `int primes[] = {2, 3, 5, 7};`. A local array with no initializer holds **garbage** until you fill it.

<!-- readings -->

![int a[4] holds four ints in a row at addresses 1000, 1004, 1008 and 1012; a[2] is at 1008, and a[4] reads past the end without any check](array-address-steps.svg)

## 1. Declaring an array

```c
int temps[7] = {21, 23, 19};
for (int i = 0; i < 7; i++) {
    printf("%d ", temps[i]);
}
printf("\n");
int primes[] = {2, 3, 5, 7};
primes[0] = 11;
printf("first: %d, last: %d\n", primes[0], primes[3]);
```

🧪 **Try it:** write `int zeros[5] = {0};` and print it: a common way to start an array at 0.

## Practice

- Histogram
- Sieve of Eratosthenes
- Ring Buffer
