while (true)
{
    string text = Console.ReadLine().Trim();
    // TODO: try ParseAge(text); print Age accepted: and stop, or the right error message
}

int ParseAge(string text)
{
    // TODO: convert the text, and throw an ArgumentException when the age is out of range
    return int.Parse(text);
}
