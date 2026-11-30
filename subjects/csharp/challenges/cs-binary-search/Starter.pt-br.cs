int n = int.Parse(Console.ReadLine());
string[] parts = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
int[] numbers = new int[n];
for (int i = 0; i < n; i++)
{
    numbers[i] = int.Parse(parts[i]);
}
int q = int.Parse(Console.ReadLine());
for (int i = 0; i < q; i++)
{
    int value = int.Parse(Console.ReadLine());
    // TODO: busca binária por value, contando os passos, e imprima a linha do resultado
}
