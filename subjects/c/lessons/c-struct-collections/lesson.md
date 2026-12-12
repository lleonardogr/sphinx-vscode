## In short

Structs combine with arrays both ways. An **array of structs** is a table: `accounts[1].balance`. A struct can hold an **array**, such as a fixed-size name: `char owner[21]`. Copy text into it with `snprintf` or `strcpy` (after checking it fits), never with `=`.

An **enum** gives names to a fixed set of choices. Behind the names are ints (0, 1, 2… by default), but the names make the code readable and work well in a `switch`.

<!-- readings -->

## 1. Arrays of structs, and arrays inside structs

```c
#include <stdio.h>

typedef struct {
    char name[16];
    int score;
} Player;

int main(void) {
    Player team[3] = {{"Ada", 12}, {"Alan", 30}, {"Grace", 21}};
    snprintf(team[0].name, sizeof team[0].name, "%s", "Ada L.");
    int best = 0;
    for (int i = 1; i < 3; i++) {
        if (team[i].score > team[best].score) {
            best = i;
        }
    }
    for (int i = 0; i < 3; i++) {
        printf("%-8s %3d%s\n", team[i].name, team[i].score, i == best ? "  <- best" : "");
    }
    return 0;
}
```

🧪 **Try it:** try `team[0].name = "Bob";` and read the error: an array can't be assigned. Then add a fourth player.

## Practice

- Student Records
- Bank Ledger
- Point in Polygon
