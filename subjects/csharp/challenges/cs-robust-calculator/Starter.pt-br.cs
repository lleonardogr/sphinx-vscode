int t = int.Parse(Console.ReadLine());
for (int i = 0; i < t; i++)
{
    string[] p = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
    // TODO: confira os problemas na ordem da tabela e imprima o resultado ou Error: mensagem
}

class CalculatorException : Exception
{
    public CalculatorException(string message) : base(message) { }
}
