const botao = document.querySelector('#alternar');
const dica = document.querySelector('#dica');

botao.addEventListener('click', () => {
  dica.hidden = !dica.hidden;
  botao.setAttribute('aria-expanded', String(!dica.hidden));
  botao.textContent = dica.hidden ? 'Mostrar dica' : 'Ocultar dica';
});
