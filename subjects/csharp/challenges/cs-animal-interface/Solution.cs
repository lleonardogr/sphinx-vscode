int n = int.Parse(Console.ReadLine());
string[] kinds = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
IAnimal[] animals = new IAnimal[n];
for (int i = 0; i < n; i++)
{
    animals[i] = kinds[i] switch
    {
        "dog" => new Dog(),
        "cat" => new Cat(),
        "cow" => new Cow(),
        _ => new Duck(),
    };
}
foreach (IAnimal animal in animals)
{
    Console.WriteLine($"The {animal.Name()} says {animal.Sound()}!");
}

interface IAnimal
{
    string Name();
    string Sound();
}

class Dog : IAnimal
{
    public string Name() => "dog";
    public string Sound() => "Woof";
}

class Cat : IAnimal
{
    public string Name() => "cat";
    public string Sound() => "Meow";
}

class Cow : IAnimal
{
    public string Name() => "cow";
    public string Sound() => "Moo";
}

class Duck : IAnimal
{
    public string Name() => "duck";
    public string Sound() => "Quack";
}
