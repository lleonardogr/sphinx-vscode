## In short

In the challenges, read a line with `fgets(buffer, sizeof buffer, stdin)`: it stops at the newline or when the buffer is full, so it never writes past the end. It **keeps** the `'\n'`, which you usually remove with `buffer[strcspn(buffer, "\n")] = '\0';` (`strcspn` gives the index of the first `'\n'`, or the length when there is none). Below, the "typed" line is written directly.

<!-- readings -->

## 1. Reading a line safely

```c
char line[32] = "Ada Lovelace\n";       // what fgets would leave
printf("before: [%s]\n", line);
line[strcspn(line, "\n")] = '\0';
printf("after:  [%s]\n", line);
```

🧪 **Try it:** remove the `\n` from the initial text and run: `strcspn` gives the length, so nothing breaks.

## Practice

- Label Printer
- CSV Fields
- Word Wrap
