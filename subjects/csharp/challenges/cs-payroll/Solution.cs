int n = int.Parse(Console.ReadLine());
var staff = new List<Employee>();
for (int i = 0; i < n; i++)
{
    string[] p = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
    staff.Add(p[0] switch
    {
        "salaried" => new Salaried(p[1], decimal.Parse(p[2])),
        "hourly" => new Hourly(p[1], decimal.Parse(p[2]), int.Parse(p[3])),
        _ => new Commissioned(p[1], decimal.Parse(p[2]), decimal.Parse(p[3]), decimal.Parse(p[4])),
    });
}
decimal total = 0;
Employee top = staff[0];
foreach (Employee e in staff)
{
    Console.WriteLine($"{e.Name} ({e.Type()}): {e.Pay():F2}");
    total += e.Pay();
    if (e.Pay() > top.Pay()) top = e;
}
Console.WriteLine($"Total payroll: {total:F2}");
Console.WriteLine($"Top earner: {top.Name}");

abstract class Employee
{
    public string Name { get; }

    protected Employee(string name)
    {
        Name = name;
    }

    public abstract string Type();
    public abstract decimal Pay();
}

class Salaried : Employee
{
    private readonly decimal monthly;

    public Salaried(string name, decimal monthly) : base(name)
    {
        this.monthly = monthly;
    }

    public override string Type() => "Salaried";
    public override decimal Pay() => monthly;
}

class Hourly : Employee
{
    private readonly decimal rate;
    private readonly int hours;

    public Hourly(string name, decimal rate, int hours) : base(name)
    {
        this.rate = rate;
        this.hours = hours;
    }

    public override string Type() => "Hourly";

    public override decimal Pay()
    {
        int extra = Math.Max(0, hours - 160);
        return (hours - extra) * rate + extra * rate * 1.5m;
    }
}

class Commissioned : Employee
{
    private readonly decimal baseSalary;
    private readonly decimal sales;
    private readonly decimal percent;

    public Commissioned(string name, decimal baseSalary, decimal sales, decimal percent) : base(name)
    {
        this.baseSalary = baseSalary;
        this.sales = sales;
        this.percent = percent;
    }

    public override string Type() => "Commissioned";
    public override decimal Pay() => baseSalary + sales * percent / 100;
}
