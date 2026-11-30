while (true)
{
    string text = Console.ReadLine().Trim();
    // TODO: tente ParseAge(text); imprima Age accepted: e pare, ou a mensagem de erro certa
}

int ParseAge(string text)
{
    // TODO: converta o texto, e lance uma ArgumentException quando a idade estiver fora do intervalo
    return int.Parse(text);
}
