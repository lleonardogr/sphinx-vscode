# Tic-Tac-Toe Winner

Read a tic-tac-toe board and say how the game stands. `X` always plays first, then the players take turns. Empty squares are `.`.

| Board | Print |
|-------|-------|
| impossible in a real game (see below) | `Invalid board` |
| `X` has three in a line | `X wins` |
| `O` has three in a line | `O wins` |
| full, with no winner | `Draw` |
| otherwise | `Game in progress` |

A board is **invalid** when:

- the number of `X` is not equal to the number of `O` or one more, or
- both players have three in a line, or
- `X` won but doesn't have one more mark than `O` (the game should have stopped), or `O` won but the counts are not equal.

**Input**

Three lines of three characters: `X`, `O` or `.`.

**Output**

One of the five messages.

**Things to know**

- The board is a **jagged array**, `char[][]`: an array of three rows, each a `char[]` from `Console.ReadLine().Trim().ToCharArray()`. `board[r][c]` is row `r`, column `c`.
- Write a method `bool Wins(char[][] board, char player)` and call it for `'X'` and for `'O'`.
- Check the impossible boards first; the other messages only make sense for valid ones.
