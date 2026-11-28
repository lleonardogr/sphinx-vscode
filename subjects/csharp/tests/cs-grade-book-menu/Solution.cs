var grades = new List<int>();
Console.WriteLine("=== Grade Book ===");
Console.WriteLine("1. Add grade");
Console.WriteLine("2. List grades");
Console.WriteLine("3. Statistics");
Console.WriteLine("4. Letter grades");
Console.WriteLine("0. Exit");
string option = Console.ReadLine().Trim();
while (option != "0")
{
    if (option == "1")
    {
        int grade = int.Parse(Console.ReadLine().Trim());
        if (grade < 0 || grade > 100)
        {
            Console.WriteLine("Invalid grade");
        }
        else
        {
            grades.Add(grade);
            Console.WriteLine($"Added {grade}");
        }
    }
    else if (option == "2" || option == "3" || option == "4")
    {
        if (grades.Count == 0)
        {
            Console.WriteLine("No grades yet");
        }
        else if (option == "2")
        {
            Console.WriteLine($"Grades: {string.Join(", ", grades)}");
        }
        else if (option == "3")
        {
            PrintStatistics();
        }
        else
        {
            foreach (int grade in grades)
            {
                Console.WriteLine($"{grade} -> {Letter(grade)}");
            }
        }
    }
    else
    {
        Console.WriteLine("Invalid option");
    }
    option = Console.ReadLine().Trim();
}
Console.WriteLine("Goodbye!");

string Letter(int grade)
{
    if (grade >= 90) return "A";
    if (grade >= 80) return "B";
    if (grade >= 70) return "C";
    if (grade >= 60) return "D";
    return "F";
}

void PrintStatistics()
{
    int sum = 0;
    int highest = grades[0];
    int lowest = grades[0];
    foreach (int grade in grades)
    {
        sum += grade;
        highest = Math.Max(highest, grade);
        lowest = Math.Min(lowest, grade);
    }
    Console.WriteLine($"Average: {(decimal)sum / grades.Count:F2}");
    Console.WriteLine($"Highest: {highest}");
    Console.WriteLine($"Lowest: {lowest}");
}
