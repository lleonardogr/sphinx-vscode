double weight = double.Parse(Console.ReadLine());
int distance = int.Parse(Console.ReadLine());
string type = Console.ReadLine().Trim();
double order = double.Parse(Console.ReadLine());
if (weight <= 0)
{
    Console.WriteLine("Invalid weight");
    return;
}
if (weight > 30)
{
    Console.WriteLine("Too heavy");
    return;
}
double price;
if (weight <= 1)
{
    price = 8.00;
}
else if (weight <= 5)
{
    price = 12.50;
}
else
{
    price = 20.00;
}
if (distance > 500)
{
    price *= 1.5;
}
bool express = type == "express";
if (express)
{
    price *= 2;
}
if (!express && order >= 200.00)
{
    Console.WriteLine("Shipping: free");
}
else
{
    Console.WriteLine($"Shipping: {price:F2}");
}
