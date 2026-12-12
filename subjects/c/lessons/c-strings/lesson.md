## In short

C has no `String` type. A string is a `char` array, and the text ends at the special character `'\0'` (the byte 0). `char s[] = "hi";` takes **3** bytes: `'h'`, `'i'` and `'\0'`. Every string function finds the end by walking until the `'\0'`, so it must always be there. The slides show the bytes.

<!-- readings -->

![A C string is a char array ending in '\0': strlen counts up to it, and strcat writes over it and adds a new one at the end](string-bytes-steps.svg)

## 1. A string is a char array ending in '\0'

```c
char s[] = "hi";
printf("sizeof: %zu, strlen: %zu\n", sizeof s, strlen(s));
for (size_t i = 0; i < sizeof s; i++) {
    printf("s[%zu] = '%c' (code %d)\n", i, s[i] ? s[i] : '0', s[i]);
}
printf("%s\n", s);
```

🧪 **Try it:** change the text to `"hello"`: what do `sizeof` and `strlen` give now? Then set `s[1] = '\0';` before the last `printf`: where does the text end?

## Practice

- Word Stats
- Vigenère Cipher
