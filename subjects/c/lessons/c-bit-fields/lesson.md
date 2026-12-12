## In short

Hardware and file formats often pack several small numbers into one integer. To read a field of w bits that starts at bit s: **shift right by s** to bring it down, then **AND with a mask of w ones** (`(1u << w) - 1`, such as `0x3F` for 6 bits). The slides do it for `0xABCD`.

<!-- readings -->

![To read bits 5 to 10 of 0xABCD, shift right by 5 to bring them to the bottom, then AND with 0x3F to keep 6 bits: 011110, or 30](shift-mask-steps.svg)

## 1. Masks: reading a field of bits

```c
// A date in 16 bits, as old disks stored it: 7 bits for the year (since 1980), 4 for the month, 5 for the day.
uint16_t date = 0x5D7B;
unsigned day = date & 0x1F;
unsigned month = (date >> 5) & 0x0F;
unsigned year = 1980 + (date >> 9);
printf("%02u/%02u/%u\n", day, month, year);
```

🧪 **Try it:** write the 16 bits of another date by hand, such as 1 January 2000 (year field 20, month 1, day 1), and check the cell reads it back.

## Practice

- RGB565 Colors
- Float Anatomy
- CRC-32
