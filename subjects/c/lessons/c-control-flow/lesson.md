## In short

Arithmetic works as in Java: `int / int` drops the decimals (`7 / 2` is `3`), `%` is the remainder, and `(double)` converts. A `char` is a small number, the character's code: `'A' + 2` is the code of `'C'`, and `c - '0'` turns the digit character `'7'` into the number 7. Print it with `%c` to see the character, or `%d` to see the code.

<!-- readings -->

## 1. Arithmetic, and chars as numbers

```c
printf("%d %d %.1f\n", 7 / 2, 7 % 2, (double) 7 / 2);
char c = 'A';
printf("%c has code %d\n", c, c);
printf("%c\n", c + 2);
char digit = '7';
printf("as a number: %d\n", digit - '0');
```

🧪 **Try it:** print the letters from `'a'` to `'z'` with a `for (char ch = 'a'; ch <= 'z'; ch++)` loop. What is `'a' - 'A'`?

## Practice

- Character Codes
- Odometer
- Day of the Year
- Command-Line Calculator
