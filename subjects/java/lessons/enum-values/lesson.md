## In short

When a value can only be one of a few options (the days of the week, the sizes of a cup), an **enum** lists them. The compiler then refuses anything else, `values()` gives all of them in order, `valueOf("SMALL")` turns text into one, and a `switch` can go through every option without a `default`.

<!-- readings -->

## 1. Enums: a fixed set of values

```java
enum Direction { NORTH, EAST, SOUTH, WEST }

Direction turnRight(Direction d) {
    return switch (d) {
        case NORTH -> Direction.EAST;
        case EAST -> Direction.SOUTH;
        case SOUTH -> Direction.WEST;
        case WEST -> Direction.NORTH;
    };
}

void main() {
    Direction facing = Direction.valueOf("NORTH");
    facing = turnRight(facing);
    IO.println("Now facing " + facing + " (number " + facing.ordinal() + ")");
    for (Direction d : Direction.values()) {
        IO.print(d + " ");
    }
    IO.println();
}
```

🧪 **Try it:** delete one `case` and read the error. Then try `Direction.valueOf("UP")` and read the exception.

## Practice

- Coins (enum)
