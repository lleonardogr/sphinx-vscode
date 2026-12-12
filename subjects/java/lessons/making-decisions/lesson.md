## In short

Watch the difference: a single `=` **stores** a value in a variable (`age = 15`), while `==` **asks** whether two values are equal.

The condition goes in parentheses and must be a `boolean`. The block goes between braces `{ }`. When the condition is `false`, Java skips the whole block and goes on with the line after it.

<!-- readings -->

![With age 70, Java tests age < 12 (false), then age >= 65 (true), runs that block and skips the else](if-chain-steps.svg)

## 1. true or false: comparing values

```java
int age = 15;
IO.println(age >= 18);   // is 15 at least 18?
IO.println(age < 18);
IO.println(age == 15);
IO.println(age != 15);

boolean adult = age >= 18;   // a comparison's result can be stored, like any value
IO.println("adult? " + adult);
```

🧪 **Try it:** change `age` to `18` and, **before running**, write down what each line will print. Which lines change? Then try `17`.

## Practice

- Even or Odd
- Grade Calculator
