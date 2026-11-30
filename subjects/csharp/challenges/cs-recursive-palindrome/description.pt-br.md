# Palíndromo recursivo

Um **palíndromo** é lido do mesmo jeito de frente para trás e de trás para frente. Ignorando maiúsculas, espaços e pontuação, `A man, a plan, a canal: Panama!` é um.

O código de cima já limpa o texto (minúsculas, só letras e dígitos). Escreva `IsPalindrome` de forma **recursiva**:

- um texto com 0 ou 1 caractere é palíndromo
- se o primeiro e o último caracteres forem diferentes, não é
- senão, é palíndromo quando a parte **entre** eles é

**Entrada**

Uma linha de texto com pelo menos uma letra ou dígito.

**Saída**

`"Racecar" is a palindrome` ou `"hello" is not a palindrome`, com a linha como foi digitada (sem os espaços em volta).

**O que você precisa saber**

- `text[0]` é o primeiro caractere e `text[^1]` o último (`^1` conta a partir do fim).
- `text[1..^1]` é um intervalo: da posição 1 até o último caractere, sem incluí-lo. Ele cria uma string nova, mais curta.
- Três casos, em ordem: curto demais para falhar, pontas diferentes, e a chamada recursiva no meio.
