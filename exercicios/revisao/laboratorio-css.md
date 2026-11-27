# Laboratório de CSS: três páginas, três testes

Use os três exercícios de aula como ponto de partida. Abra o HTML no navegador e experimente as alterações nas ferramentas de desenvolvedor ou em uma cópia local. Este roteiro é material complementar de revisão.

## 1. Colorful Creature — contraste

Abra o [exercício](../aula/colorful-creature.html) e observe o título e o parágrafo escuros sobre o fundo amarelo. Na regra de `h1, p`, troque temporariamente `color: #35200e` por `color: orange` para comparar com a cor do código original. Qual das duas cores facilita a leitura com o mesmo fundo? No HTML, procure também o único `<title>` no `<head>`: ele define o título da aba.

## 2. The Ocean — largura e rolagem

No [exercício do oceano](../aula/oceano-overflow.html), selecione o bloco `.info`. Ele tem largura de 70% em telas maiores, altura de 200 pixels e `overflow: auto`. Em telas estreitas, a largura passa a 100%. Diminua a largura da janela: o texto tende a ocupar mais linhas. Depois, desative temporariamente `height: 200px` e observe se o bloco cresce para acomodar o conteúdo. O teste ajuda a decidir quando usar rolagem interna e quando deixar o texto seguir o fluxo da página.

## 3. Fontes famosas — estilos compartilhados

No [exercício de tipografia](../aula/fontes-famosas.html), as classes `.quote` e `.declaration` têm as mesmas quatro declarações. Teste reuni-las em uma só regra:

```css
.quote,
.declaration {
    background-color: yellow;
    font-style: italic;
    font-size: 13px;
    font-weight: bold;
}
```

Confira que o visual continua igual. Em seguida, acrescente uma regra exclusiva para `.declaration` e altere apenas seu fundo. Assim, as duas classes compartilham o estilo base, mas os dois grupos ainda podem ser diferenciados.

## Para registrar a revisão

Anote **o que mudou no código**, **o que apareceu na tela** e **qual versão faz mais sentido para a página**. Compare uma alteração por vez para identificar qual propriedade produziu cada efeito.

[Voltar ao índice de exercícios](../README.md)
