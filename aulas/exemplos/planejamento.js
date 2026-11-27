"use strict";

const formulario = document.querySelector("#planejamento");
const campo = document.querySelector("#sessoes");
const mensagem = document.querySelector("#mensagem");
const lista = document.querySelector("#lista");
const assuntos = ["HTML", "CSS", "JavaScript"];

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const total = Number(campo.value);
  lista.replaceChildren();

  if (!Number.isInteger(total) || total < 1 || total > 8) {
    mensagem.textContent = "Escolha um número inteiro entre 1 e 8.";
    return;
  }

  const pausa = total > 3 ? "Divida o plano em blocos e faça pausas." : "Faça uma sessão de cada vez.";
  for (let i = 0; i < total; i++) {
    const item = document.createElement("li");
    // O resto da divisão repete os assuntos em ciclos de três.
    item.textContent = assuntos[i % assuntos.length];
    lista.append(item);
  }

  mensagem.textContent = total + (total === 1 ? " sessão. " : " sessões. ") + pausa;
});
