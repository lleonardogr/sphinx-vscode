## Em resumo

Structs e arrays se combinam dos dois jeitos. Um **array de structs** é uma tabela: `accounts[1].balance`. Uma struct pode guardar um **array**, como um nome de tamanho fixo: `char owner[21]`. Copie texto nele com `snprintf` ou `strcpy` (depois de conferir que cabe), nunca com `=`.

Um **enum** dá nomes a um conjunto fixo de opções. Por trás dos nomes há ints (0, 1, 2… por padrão), mas os nomes deixam o código legível e combinam bem com um `switch`.

<!-- readings -->

## 1. Arrays de structs, e arrays dentro de structs

```c
#include <stdio.h>

typedef struct {
    char name[16];
    int score;
} Player;

int main(void) {
    Player team[3] = {{"Ada", 12}, {"Alan", 30}, {"Grace", 21}};
    snprintf(team[0].name, sizeof team[0].name, "%s", "Ada L.");
    int best = 0;
    for (int i = 1; i < 3; i++) {
        if (team[i].score > team[best].score) {
            best = i;
        }
    }
    for (int i = 0; i < 3; i++) {
        printf("%-8s %3d%s\n", team[i].name, team[i].score, i == best ? "  <- melhor" : "");
    }
    return 0;
}
```

🧪 **Experimente:** tente `team[0].name = "Bob";` e leia o erro: não dá para atribuir a um array. Depois acrescente um quarto jogador.

## Pratique

- Fichas de alunos
- Livro-caixa do banco
- Ponto no polígono
