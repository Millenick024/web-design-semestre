# CSS responsivo

Uma regra CSS tem seletor e declarações. Quando duas regras afetam a mesma propriedade, a cascata usa fatores como origem, importância, especificidade e ordem. Entre duas regras comuns de mesma prioridade e especificidade, a última vence.

O box model é composto por conteúdo, preenchimento (`padding`), borda e margem. Com `box-sizing: border-box`, uma largura explícita inclui conteúdo, preenchimento e borda; a margem fica fora. Para tipografia, combine `font-family`, `font-size` e `line-height`, mantendo alternativas para fontes indisponíveis.

Flexbox distribui elementos em um eixo principal. Grid facilita layouts com linhas e colunas. Variáveis CSS permitem reutilizar cores e espaçamentos:

```css
:root { --espaco: 1rem; }
.cartoes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: var(--espaco);
}
img { max-width: 100%; height: auto; }
```

Uma media query pode mudar o layout em determinada largura. Teste também se textos longos quebram corretamente e se o zoom mantém os controles acessíveis.

**Confira na prática:** [filtro de projetos](../exemplos/03-filtro-dom/index.html) e [CSS do Elda](../projetos/elda-doces/codigo-selecionado/app.css).
