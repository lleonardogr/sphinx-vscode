var account = new Account();
int n = int.Parse(Console.ReadLine());
for (int i = 0; i < n; i++)
{
    string[] p = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
    if (p[0] == "deposit")
    {
        int amount = int.Parse(p[1]);
        account.Deposit(amount);
        Console.WriteLine($"Deposited {amount}");
    }
    else if (p[0] == "balance")
    {
        Console.WriteLine($"Balance: {account.Balance}");
    }
    else
    {
        int amount = int.Parse(p[1]);
        try
        {
            account.Withdraw(amount);
            Console.WriteLine($"Withdrew {amount}");
        }
        catch (InsufficientFundsException e)
        {
            Console.WriteLine($"Error: {e.Message}");
        }
    }
}

class InsufficientFundsException : Exception
{
    // TODO: a constructor that builds the message "Insufficient funds: balance B, requested R"
}

class Account
{
    public int Balance { get; private set; }

    public void Deposit(int amount) => Balance += amount;

    public void Withdraw(int amount)
    {
        // TODO: throw an InsufficientFundsException when amount is more than the balance
        Balance -= amount;
    }
}
