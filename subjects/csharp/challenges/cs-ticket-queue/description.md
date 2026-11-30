# Ticket Queue (Queue)

Simulate the line at a help desk. People are served in the order they arrive: **first in, first out**.

| Command | Prints |
|---------|--------|
| `arrive NAME` | `NAME joined at position p` (`p` counts from 1 at the front) |
| `serve` | `Serving NAME` for the person at the front, who leaves the line, or `No one waiting` |
| `status` | `Waiting: Ana, Bia` from front to back, or `Waiting: nobody` |

**Input**

- Line 1: `n`, the number of commands
- Then `n` commands. Names have no spaces.

**Output**

One line per command.

**Things to know**

- `Queue<string>` is "first in, first out": `Enqueue` adds at the back, `Dequeue` takes from the front, `Peek` looks at the front.
- `TryDequeue(out var x)` returns `false` on an empty queue instead of throwing an exception.
- Removing the first item of a `List` shifts every other item; a `Queue` doesn't.
