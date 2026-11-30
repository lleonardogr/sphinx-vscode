int moves = 0;
int n = int.Parse(Console.ReadLine());
Hanoi(n, 'A', 'C', 'B');
Console.WriteLine($"Total moves: {moves}");

void Hanoi(int n, char from, char to, char via)
{
    if (n == 0)
    {
        return;
    }
    Hanoi(n - 1, from, via, to);
    Console.WriteLine($"Move disk {n} from {from} to {to}");
    moves++;
    Hanoi(n - 1, via, to, from);
}
