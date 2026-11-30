char[][] board = new char[3][];
for (int r = 0; r < 3; r++)
{
    board[r] = Console.ReadLine().Trim().ToCharArray();
}
int x = 0, o = 0;
foreach (char[] row in board)
{
    foreach (char c in row)
    {
        if (c == 'X') x++;
        if (c == 'O') o++;
    }
}
bool xWins = Wins(board, 'X');
bool oWins = Wins(board, 'O');
if ((x != o && x != o + 1) || (xWins && oWins) || (xWins && x != o + 1) || (oWins && x != o))
{
    Console.WriteLine("Invalid board");
}
else if (xWins)
{
    Console.WriteLine("X wins");
}
else if (oWins)
{
    Console.WriteLine("O wins");
}
else if (x + o == 9)
{
    Console.WriteLine("Draw");
}
else
{
    Console.WriteLine("Game in progress");
}

bool Wins(char[][] b, char p)
{
    for (int i = 0; i < 3; i++)
    {
        if (b[i][0] == p && b[i][1] == p && b[i][2] == p) return true;
        if (b[0][i] == p && b[1][i] == p && b[2][i] == p) return true;
    }
    return (b[0][0] == p && b[1][1] == p && b[2][2] == p) || (b[0][2] == p && b[1][1] == p && b[2][0] == p);
}
