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

// TODO: let each animal speak: The dog says Woof!

// TODO: interface IAnimal, and the classes Dog, Cat, Cow and Duck
interface IAnimal
{
}

class Dog : IAnimal { }
class Cat : IAnimal { }
class Cow : IAnimal { }
class Duck : IAnimal { }
