# ID Generator (static)

A help desk gives every new ticket a number: the first is `#1`, the next `#2`, and so on. Complete the class `Ticket` so that **each ticket gets the next id automatically** when it is created, and `Ticket.Count()` says how many were created.

The code that reads the input is ready. For three tickets it prints:

```
#1 Fix login
#2 Add dark mode
#3 Update docs
Tickets created: 3
```

**Input**

- Line 1: `n`, the number of tickets (0 to 100)
- Then `n` lines, each with a ticket title

**Things to know**

- A `static` field exists once for the whole class, not once per object: it's how tickets know the next number.
- `public int Id { get; }` is a read-only **property**: set it in the constructor, read it as `t.Id`. (Java would write a `getId()` method.)
- A `static` method is called on the class: `Ticket.Count()`.
