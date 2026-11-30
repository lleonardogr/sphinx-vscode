# Initials

Turn a full name into its initials: the first letter of every word in **uppercase**, each followed by a dot.

`Ana Lima` becomes `A.L.` and `maria clara souza` becomes `M.C.S.`.

**Input**

One line with a name of one or more words. Words are separated by one or more spaces, and the line may start or end with spaces.

**Output**

The initials, like `A.L.`.

**Things to know**

- `name.Split(' ', StringSplitOptions.RemoveEmptyEntries)` cuts the line at the spaces and drops the empty pieces that extra spaces would leave.
- `char.ToUpper(c)` gives the uppercase version of a character.
- Build the answer in a `string` with `+=`, or with a `StringBuilder` (`using System.Text;`).
