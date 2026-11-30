int temperature = int.Parse(Console.ReadLine());
string label = temperature > 30 ? "Hot" : temperature < 10 ? "Cold" : "Mild";
Console.WriteLine(label);
