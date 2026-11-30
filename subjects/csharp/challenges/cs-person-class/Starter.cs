int n = int.Parse(Console.ReadLine());
for (int i = 0; i < n; i++)
{
    string[] p = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
    var person = new Person(p[0], int.Parse(p[1]));
    Console.WriteLine(person.Introduce());
}

class Person
{
    private string name;
    private int age;

    public Person(string name, int age)
    {
        // TODO: store the values in the fields
    }

    public string Introduce()
    {
        // TODO: return the introduction
        return "";
    }
}
