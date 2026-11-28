string text = Console.ReadLine();
var stack = new Stack<char>();
bool balanced = true;

// TODO: push the openers and match each closer with the top of the stack

Console.WriteLine(balanced && stack.Count == 0 ? "Balanced" : "Not balanced");
