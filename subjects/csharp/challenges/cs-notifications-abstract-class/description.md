# Notifications (Abstract Class)

An app sends the same kind of message through three channels. The common part, the line that says where the message goes, is written once in an **abstract class**; each channel decides only how to shape the text.

Write an abstract class `Notification`:

- a `private readonly` field with the recipient, set by its constructor;
- `abstract string Channel()`: `EMAIL`, `SMS` or `PUSH`;
- `abstract string Format(string text)`: how the channel shapes the text;
- `string Send(string text)`, written **once** in `Notification`, which returns `CHANNEL to RECIPIENT: formatted text`.

Then write three subclasses:

| Class | Channel() | Format(text) |
|---|---|---|
| `Email` | `EMAIL` | the text as it is |
| `Sms` | `SMS` | the text if it has at most 16 characters; otherwise its first 13 characters followed by `...` |
| `Push` | `PUSH` | the text in upper case |

**Input**

- Line 1: the number of notifications `n`
- Then `n` lines: a type (`email`, `sms` or `push`), a recipient (no spaces), and the text (the rest of the line)

**Output**

What `Send` returns for each notification, in order:

```
EMAIL to ana@example.org: Your order has shipped
SMS to +5511999990000: Your code: 4821
PUSH to bia: MEETING AT 3PM
```

**Things to know**

- An abstract class can't be created with `new`, but it can hold fields and finished methods, such as `Send`, next to `abstract` ones.
- A subclass constructor calls the parent's with `: base(to)` (Java's `super(to)`).
- `Send` calls `Channel()` and `Format(text)`, and each object runs its own version: the subclass fills the gaps.
