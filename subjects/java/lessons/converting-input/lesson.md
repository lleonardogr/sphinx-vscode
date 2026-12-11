## In short

Changing a variable based on its own value is so common that Java has shortcuts: `total += 5` means `total = total + 5` (also `-=`, `*=`, `/=`), and `count++` adds 1 (`count--` subtracts 1). You'll use them all the time in loops.

`Math` holds ready-made calculations: `Math.round(x)` rounds to the nearest whole number (giving a `long`), `Math.pow(a, b)` is a to the power of b, `Math.sqrt(x)` the square root, `Math.abs(x)` the distance from zero, and `Math.max` / `Math.min` the larger or smaller of two values.

<!-- readings -->

## 1. Shortcuts: +=, ++ and --

```java
int total = 10;
total += 5;
IO.println(total);
total *= 2;
IO.println(total);
int count = 0;
count++;
count++;
count--;
IO.println(count);
```

🧪 **Try it:** predict the three numbers first. Then add `total /= 4;` and print it: is the result a whole number? Why?

### Try a new case

A group shares 17 coins among five people. Predict the quotient and remainder, then change the number of people. What must stay true about the two results?

```java
int coins = 17, people = 5;
int each = coins / people, left = coins % people;
IO.println(each * people + left == coins);
```

## Practice

- Celsius to Fahrenheit
- Time Converter
- Split the Bill
