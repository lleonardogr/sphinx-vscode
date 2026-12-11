## In short

An array's name, used in an expression, is the **address of its first element**: `a` is `&a[0]`. Adding to a pointer moves it by whole **elements**, not bytes: `a + 1` points to `a[1]`. That's what `a[i]` really means: `*(a + i)`. A pointer can also walk an array with `p++`.

<!-- readings -->

## 1. Pointers and arrays

```c
int a[] = {10, 20, 30, 40};
printf("a == &a[0]? %d\n", a == &a[0]);
printf("*(a + 2) = %d, a[2] = %d\n", *(a + 2), a[2]);
int sum = 0;
for (int *p = a; p < a + 4; p++) {
    sum += *p;
}
printf("sum = %d\n", sum);
```

🧪 **Try it:** print `(char *) (a + 1) - (char *) a`: one step of an `int` pointer is how many bytes?

## Practice

- Reverse Words
- Find Every Match
- Multi-Key Sort
