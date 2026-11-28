string[] size = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
int rows = int.Parse(size[0]);
int cols = int.Parse(size[1]);
int[,] grid = new int[rows, cols];
for (int r = 0; r < rows; r++)
{
    string[] p = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
    for (int c = 0; c < cols; c++)
    {
        grid[r, c] = int.Parse(p[c]);
    }
}

// TODO: imprima as somas das linhas, as somas das colunas e o total
