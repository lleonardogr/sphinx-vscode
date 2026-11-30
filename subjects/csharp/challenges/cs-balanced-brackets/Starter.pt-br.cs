string text = Console.ReadLine();
var stack = new Stack<char>();
bool balanced = true;

// TODO: empilhe os de abertura e confira cada fechamento com o topo da pilha

Console.WriteLine(balanced && stack.Count == 0 ? "Balanced" : "Not balanced");
