# HTML semântico e acessibilidade

Elementos com significado descrevem a função do conteúdo. Use `header` para apresentação, `nav` para navegação, `main` para o conteúdo principal, `article` para algo que faça sentido sozinho, `aside` para conteúdo complementar e `footer` para informações finais.

```html
<nav aria-label="Seções do blog">
  <a href="#posts">Ir para os posts</a>
</nav>
<main id="posts">
  <h1>Blog de Web Design</h1>
  <article>
    <h2>Meu primeiro post</h2>
    <p>Hoje pratiquei navegação por âncoras.</p>
  </article>
</main>
```

As tags de título indicam níveis de organização. Para mudar seu tamanho, use CSS. Para imagens informativas, escreva um `alt` útil; imagens decorativas podem usar `alt=""`. Use `label for="email"` ligado a `id="email"` para que o campo tenha um nome acessível. Em tabelas, `caption` identifica o assunto e `th scope="col"` associa o cabeçalho à coluna.

**Confira na prática:** [exemplo com formulário e tabela](../exemplos/02-elementos-html5/index.html).
