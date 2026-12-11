## In short

Computers store text as numbers: each character has a **code**. In **ASCII**, `A` is 65, `a` is 97, the digit `0` is 48 and the space is 32, and each lower-case letter is exactly 32 after its upper-case one. In Java, a `char` is a number too, so you can do arithmetic with it.

ASCII has only 128 codes. **Unicode** numbers every character of every language, from é to 😀, with a **code point** such as `U+00E9`. **UTF-8** stores each code point in 1 to 4 bytes, more for bigger code points: `A` takes 1 byte, `é` 2, `€` 3, `😀` 4. ASCII text is already valid UTF-8, which is why UTF-8 is the web's encoding. The slides encode one character.

<!-- readings -->

![Encoding é, code point U+00E9, in UTF-8: its 11 bits fill the pattern 110xxxxx 10xxxxxx, giving the bytes C3 A9](utf8-steps.svg)

## 1. Characters are numbers

```java
IO.println((int) 'A');
IO.println((int) 'a');
IO.println('a' - 'A');
IO.println((char) ('A' + 2));
IO.println((int) '0' + " " + (int) ' ');
```

🧪 **Try it:** turn `'7'` into the number 7 with arithmetic. Why does `'7' + 1` print 56?

## Practice

- Case Flipper
- UTF-8 Encoder
