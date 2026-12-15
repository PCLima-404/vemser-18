"use strict";

// Barra do topo: tamanho da fonte e alto contraste.
// As escolhas ficam no localStorage e valem na próxima visita.
// O bloco { } evita que estas variáveis se misturem com as dos outros arquivos.
{
  const FONTE_MIN = 80;
  const FONTE_MAX = 160;
  const FONTE_PASSO = 10;

  const raiz = document.documentElement;
  const btnDiminuir = document.getElementById("btn-diminuir");
  const btnAumentar = document.getElementById("btn-aumentar");
  const btnContraste = document.getElementById("btn-contraste");
  const mostrador = document.getElementById("tamanho-fonte");

  let fonte = Number(localStorage.getItem("mirante-fonte")) || 100;
  let contraste = localStorage.getItem("mirante-contraste") === "1";

  // O CSS usa rem, então mudar a fonte da raiz aumenta o site todo
  function aplicarFonte() {
    raiz.style.fontSize = `${fonte}%`;
    mostrador.textContent = `${fonte}%`;
    // aria-disabled em vez de disabled: o botão continua recebendo foco
    btnDiminuir.setAttribute("aria-disabled", fonte === FONTE_MIN);
    btnAumentar.setAttribute("aria-disabled", fonte === FONTE_MAX);
  }

  function mudarFonte(passo) {
    fonte = Math.min(FONTE_MAX, Math.max(FONTE_MIN, fonte + passo));
    localStorage.setItem("mirante-fonte", fonte);
    aplicarFonte();
  }

  function aplicarContraste() {
    raiz.classList.toggle("alto-contraste", contraste);
    btnContraste.setAttribute("aria-pressed", contraste);
  }

  btnDiminuir.addEventListener("click", () => mudarFonte(-FONTE_PASSO));
  btnAumentar.addEventListener("click", () => mudarFonte(FONTE_PASSO));
  btnContraste.addEventListener("click", () => {
    contraste = !contraste;
    localStorage.setItem("mirante-contraste", contraste ? "1" : "0");
    aplicarContraste();
  });

  aplicarFonte();
  aplicarContraste();
}
