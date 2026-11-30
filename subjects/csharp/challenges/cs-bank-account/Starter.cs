var account = new BankAccount();
int n = int.Parse(Console.ReadLine());
for (int i = 0; i < n; i++)
{
    string[] p = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
    if (p[0] == "balance")
    {
        Console.WriteLine($"Balance: {account.Balance}");
        continue;
    }
    int amount = int.Parse(p[1]);
    if (p[0] == "deposit")
    {
        Console.WriteLine(account.Deposit(amount) ? $"Deposited {amount}" : "Invalid amount");
    }
    else if (amount <= 0)
    {
        Console.WriteLine("Invalid amount");
    }
    else if (account.Withdraw(amount))
    {
        Console.WriteLine($"Withdrew {amount}");
    }
    else
    {
        Console.WriteLine("Insufficient funds");
    }
}

class BankAccount
{
    private int balance = 0;

    public int Balance => balance;

    public bool Deposit(int amount)
    {
        // TODO: add a positive amount and return true; otherwise return false
        return false;
    }

    public bool Withdraw(int amount)
    {
        // TODO: remove the amount if the balance allows it
        return false;
    }
}
