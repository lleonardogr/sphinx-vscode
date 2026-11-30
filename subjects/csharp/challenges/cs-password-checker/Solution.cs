string password = Console.ReadLine();
bool hasUpper = false, hasLower = false, hasDigit = false;
foreach (char c in password)
{
    if (char.IsUpper(c)) hasUpper = true;
    if (char.IsLower(c)) hasLower = true;
    if (char.IsDigit(c)) hasDigit = true;
}
bool strong = true;
if (password.Length < 8) { Console.WriteLine("Too short"); strong = false; }
if (!hasUpper) { Console.WriteLine("Needs an uppercase letter"); strong = false; }
if (!hasLower) { Console.WriteLine("Needs a lowercase letter"); strong = false; }
if (!hasDigit) { Console.WriteLine("Needs a digit"); strong = false; }
if (strong) Console.WriteLine("Strong password");
