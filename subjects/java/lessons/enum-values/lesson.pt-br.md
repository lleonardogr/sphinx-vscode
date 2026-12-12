## Em resumo

Quando um valor só pode ser uma entre poucas opções (os dias da semana, os tamanhos de um copo), um **enum** as lista. Aí o compilador recusa qualquer outra coisa, `values()` devolve todas em ordem, `valueOf("SMALL")` transforma um texto numa delas, e um `switch` pode cobrir cada opção sem `default`.

<!-- readings -->

## 1. Enums: um conjunto fixo de valores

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
    IO.println("Agora virado para " + facing + " (número " + facing.ordinal() + ")");
    for (Direction d : Direction.values()) {
        IO.print(d + " ");
    }
    IO.println();
}
```

🧪 **Experimente:** apague um `case` e leia o erro. Depois tente `Direction.valueOf("UP")` e leia a exceção.

## Pratique

- Moedas (enum)
