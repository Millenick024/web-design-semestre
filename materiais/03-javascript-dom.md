# JavaScript, eventos e DOM

O navegador representa os elementos HTML como objetos do DOM. `querySelector` retorna o primeiro elemento correspondente; `querySelectorAll` retorna a lista das correspondências. Com `addEventListener`, associamos uma função a eventos como clique ou mudança de valor.

```html
<button id="mostrar" type="button">Mostrar mensagem</button>
<p id="saida" role="status"></p>
<script>
  const botao = document.querySelector('#mostrar');
  const saida = document.querySelector('#saida');

  botao.addEventListener('click', () => {
    saida.textContent = 'Evento recebido!';
  });
</script>
```

O script vem depois dos elementos que ele consulta. Um script externo também pode usar `defer`. `textContent` escreve texto sem interpretá-lo como HTML. Para filtros, uma opção é controlar `hidden` e atualizar a contagem exibida ao usuário.

**Confira na prática:** [exemplo de filtro](../exemplos/03-filtro-dom/index.html).
