## In short

An array's size is fixed when you write the code, and a local array disappears when its function returns. Both are a problem when the size comes from the data (how many numbers will the user type?) or when the data must outlive the function. The answer is the **heap**: a big area where the program asks for blocks while it runs, and gives them back when it's done.

<!-- readings -->

![malloc reserves a block in the heap, realloc grows it (maybe moving it), and free gives it back while the pointer keeps the old address until it is set to NULL](malloc-steps.svg)

## 1. Why ask for memory while running?

```c
int n = 5;                              // imagine this came from the input
int *squares = malloc(n * sizeof *squares);
if (squares == NULL) {
    return 1;                           // no memory: give up
}
for (int i = 0; i < n; i++) {
    squares[i] = i * i;                 // used just like an array
}
for (int i = 0; i < n; i++) {
    printf("%d ", squares[i]);
}
printf("\n");
free(squares);                          // give it back
```

🧪 **Try it:** change `n` to 12 and run: the size is just a variable now.

## Practice

- Unknown Count
- Longest Line
