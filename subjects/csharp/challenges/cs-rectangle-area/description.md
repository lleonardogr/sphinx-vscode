# Rectangle Area and Perimeter

Read the **width** and **height** of a rectangle (they can have decimals) and print its area and perimeter with **exactly two decimal places**.

**Input**

One line with two decimal numbers: `width height`.

**Output**

```
Area: <width * height>
Perimeter: <2 * (width + height)>
```

**Things to know**

- Use `double` for numbers with decimals. `double.Parse(text)` turns text like `"2.5"` into a `double`.
- `{area:F2}` inside an interpolated string prints the number with two decimals: `$"Area: {area:F2}"`.
