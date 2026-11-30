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
int[] rowSums = new int[rows];
int[] colSums = new int[cols];
int total = 0;
for (int r = 0; r < rows; r++)
{
    for (int c = 0; c < cols; c++)
    {
        rowSums[r] += grid[r, c];
        colSums[c] += grid[r, c];
        total += grid[r, c];
    }
}
Console.WriteLine($"Row sums: {string.Join(" ", rowSums)}");
Console.WriteLine($"Column sums: {string.Join(" ", colSums)}");
Console.WriteLine($"Total: {total}");
