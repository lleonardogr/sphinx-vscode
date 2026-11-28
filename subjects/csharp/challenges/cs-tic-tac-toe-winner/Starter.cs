char[][] board = new char[3][];
for (int r = 0; r < 3; r++)
{
    board[r] = Console.ReadLine().Trim().ToCharArray();
}

// TODO: count the marks, check who wins, and print one of the five messages

bool Wins(char[][] board, char player)
{
    // TODO: three in a row, a column or a diagonal
    return false;
}
