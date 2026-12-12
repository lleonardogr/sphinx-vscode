## In short

A loop can sit inside another. For **each** round of the outer loop, the inner loop runs **all** its rounds. With 3 rows and 4 columns, the inner body runs 3 × 4 = 12 times. That's how you go through grids and tables.

The inner loop's limit can use the outer counter. With `col <= row`, row 1 gets 1 column, row 2 gets 2, and so on: a triangle. Counting down in the outer loop turns it upside down, and printing spaces first moves it to the right.

<!-- readings -->

![For each round of the outer loop the inner loop runs all its rounds, 3 × 3 = 9 times in all; when the inner loop stops at col <= row, the rows grow into a triangle](nested-steps.svg)

## 1. Loops inside loops

```java
for (int row = 1; row <= 3; row++) {
    for (int col = 1; col <= 4; col++) {
        IO.print("(" + row + "," + col + ") ");
    }
    IO.println();   // end of the row
}
```

🧪 **Try it:** make a 5 × 5 square of `#`. Then make the inner loop run `col <= row` times: what shape appears?

## Practice

- Multiplication Table
- Number Pyramid
