int moves = 0;
int n = int.Parse(Console.ReadLine());
Hanoi(n, 'A', 'C', 'B');
Console.WriteLine($"Total moves: {moves}");

void Hanoi(int n, char from, char to, char via)
{
    // TODO: move n disks from "from" to "to", printing each move
}
