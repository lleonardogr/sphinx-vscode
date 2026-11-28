string text = Console.ReadLine();
var stack = new Stack<char>();
bool balanced = true;
foreach (char c in text)
{
    if (c == '(' || c == '[' || c == '{')
    {
        stack.Push(c);
    }
    else if (c == ')' || c == ']' || c == '}')
    {
        char expected = c == ')' ? '(' : c == ']' ? '[' : '{';
        if (stack.Count == 0 || stack.Pop() != expected)
        {
            balanced = false;
            break;
        }
    }
}
Console.WriteLine(balanced && stack.Count == 0 ? "Balanced" : "Not balanced");
