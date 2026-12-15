"use strict";

// Usa os dados de passeios.js e as buscas de apis.js (carregados antes no index.html)

const FOTO_HERO = "File:PNM do Morro do Pai Inácio - Dramatizar(003).jpg";

const el = (id) => document.getElementById(id);
const acharPasseio = (id) => passeios.find((p) => p.id === id);

const lista = el("lista-passeios");
const statusPasseios = el("status-passeios");
const btnAtualizar = el("btn-atualizar");
const botoesFiltro = document.querySelectorAll("[data-filtro]");
const btnMenu = el("btn-menu");
const menu = el("menu-lista");
const form = el("form-reserva");
const { nome, passeio, data, pessoas, cep, cidade } = form.elements;
const dicaCep = el("dica-cep");
const TEXTO_DICA_CEP = dicaCep.textContent;

// Respostas das APIs: undefined = buscando, null = falhou
const clima = {}; // uma entrada por passeio
let fotos;

// ---------- Cards ----------
function mostrarCards(filtro) {
  const visiveis = passeios.filter((p) => filtro === "todos" || p.esforco === filtro);

  lista.innerHTML = visiveis
    .map(
      (p) => `
      <article class="card">
        <figure class="foto" data-foto="${p.id}"></figure>
        <p class="card-tempo" data-tempo="${p.id}"></p>
        <div class="card-corpo">
          <h3>${p.nome}</h3>
          <p class="card-detalhes">Esforço ${p.esforco}, ${p.duracao}</p>
          <p class="card-descricao">${p.descricao}</p>
          <button type="button" class="btn btn-acao" data-reservar="${p.id}">Reservar<span class="visualmente-oculto"> ${p.nome}</span></button>
        </div>
      </article>`,
    )
    .join("");

  mostrarFotosDosCards();
  mostrarTempoDosCards();
  return visiveis.length;
}

function filtrar(botaoClicado) {
  botoesFiltro.forEach((b) => b.setAttribute("aria-pressed", b === botaoClicado));
  const total = mostrarCards(botaoClicado.dataset.filtro);
  statusPasseios.textContent = total === 1 ? "1 passeio encontrado." : `${total} passeios encontrados.`;
}

// Leva ao formulário com o passeio já escolhido
function reservar(id) {
  passeio.value = id;
  marcarErro(passeio, "");
  mostrarPrevisao();
  el("reserva").scrollIntoView();
  nome.focus({ preventScroll: true });
}

// ---------- Fotos ----------
function mostrarFoto(figura, foto, alt) {
  const legenda = document.createElement("figcaption");
  if (!foto) {
    legenda.textContent = "Foto indisponível";
    figura.replaceChildren(legenda);
    return;
  }

  const img = new Image();
  img.alt = alt;
  if (alt) img.loading = "lazy"; // só os cards; a foto da abertura carrega na hora
  img.src = foto.url;

  const link = document.createElement("a");
  link.href = foto.pagina;
  link.textContent = foto.credito;
  legenda.append("Foto: ", link);
  figura.replaceChildren(img, legenda);
}

function mostrarFotosDosCards() {
  if (fotos === undefined) return;
  lista.querySelectorAll("[data-foto]").forEach((figura) => {
    const { foto, alt } = acharPasseio(figura.dataset.foto);
    mostrarFoto(figura, fotos?.[foto], alt);
  });
}

async function carregarFotosDosCards() {
  try {
    fotos = await buscarFotos(passeios.map((p) => p.foto), 960);
  } catch (erro) {
    console.error(erro);
    fotos = null;
  }
  mostrarFotosDosCards();
}

async function carregarFotoHero() {
  try {
    const largura = window.innerWidth > 700 ? 1920 : 960;
    const { [FOTO_HERO]: foto } = await buscarFotos([FOTO_HERO], largura);
    // Foto decorativa: alt vazio. Se não vier, fica o fundo verde
    if (foto) mostrarFoto(el("foto-hero"), foto, "");
  } catch (erro) {
    console.error(erro);
  }
}

// ---------- Tempo nos cards ----------
function textoTempo({ id, cidade: local }) {
  if (clima[id] === undefined) return `${local}: buscando o tempo...`;
  if (clima[id] === null) return `${local}: tempo indisponível`;
  const { temperature_2m: temperatura, weather_code: codigo } = clima[id].current;
  return `${local}: ${Math.round(temperatura)} °C, ${descreverTempo(codigo)}`;
}

function mostrarTempoDosCards() {
  lista.querySelectorAll("[data-tempo]").forEach((p) => {
    p.textContent = textoTempo(acharPasseio(p.dataset.tempo));
  });
}

async function carregarTempo() {
  if (btnAtualizar.getAttribute("aria-disabled") === "true") return;
  btnAtualizar.setAttribute("aria-disabled", "true");
  statusPasseios.textContent = "Buscando o tempo de cada passeio...";

  // allSettled: se um destino falhar, os outros aparecem mesmo assim
  const respostas = await Promise.allSettled(passeios.map(buscarTempo));
  let falhas = 0;
  respostas.forEach(({ value, reason }, i) => {
    clima[passeios[i].id] = value ?? null;
    if (reason) {
      falhas++;
      console.error(reason);
    }
  });

  mostrarTempoDosCards();
  mostrarPrevisao();
  statusPasseios.textContent = falhas
    ? `Não deu para buscar o tempo de ${falhas} de ${passeios.length} passeios. Tente "Atualizar tempo".`
    : "Tempo atualizado.";
  btnAtualizar.removeAttribute("aria-disabled");
}

// ---------- Previsão para a data escolhida ----------
function mostrarPrevisao() {
  const caixa = el("previsao");
  const escolhido = acharPasseio(passeio.value);
  if (!escolhido || !data.value) {
    caixa.textContent = "Escolha o passeio e a data para ver a previsão do dia.";
    return;
  }

  const tempo = clima[escolhido.id];
  if (tempo === undefined) {
    caixa.textContent = "Buscando a previsão...";
    return;
  }
  if (tempo === null) {
    caixa.textContent = "Previsão indisponível agora. Você pode reservar mesmo assim.";
    return;
  }

  const { daily } = tempo;
  const dia = daily.time.indexOf(data.value);
  if (dia === -1) {
    caixa.textContent = "A previsão só cobre os próximos 16 dias. Volte mais perto da data para conferir.";
    return;
  }

  const dataPorExtenso = new Date(`${data.value}T12:00`).toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  const temperaturas = document.createElement("strong");
  temperaturas.textContent = `${Math.round(daily.temperature_2m_min[dia])} a ${Math.round(daily.temperature_2m_max[dia])} °C`;
  const chuva = daily.precipitation_probability_max[dia];
  const textoChuva = chuva === null ? "" : ` Chance de chuva: ${chuva}%.`;

  caixa.replaceChildren(
    `${escolhido.cidade}, ${dataPorExtenso}`,
    temperaturas,
    `Previsão: ${descreverTempo(daily.weather_code[dia])}.${textoChuva}`,
  );
}

// ---------- CEP ----------
const soNumeros = (texto) => texto.replace(/\D/g, "");

async function preencherCidade(numeros) {
  dicaCep.textContent = "Buscando o CEP...";
  try {
    const encontrada = await buscarCidade(numeros);
    // Se a pessoa mudou o CEP durante a busca, ignora a resposta antiga
    if (soNumeros(cep.value) !== numeros) return;

    if (!encontrada) {
      dicaCep.textContent = "CEP não encontrado. Confira os números ou digite a cidade.";
      return;
    }
    cidade.value = encontrada;
    marcarErro(cidade, "");
    dicaCep.textContent = `Cidade preenchida: ${encontrada}.`;
  } catch (erro) {
    console.error(erro);
    dicaCep.textContent = "Não deu para buscar o CEP. Digite a cidade.";
  }
}

function formatarCep() {
  const numeros = soNumeros(cep.value).slice(0, 8);
  cep.value = numeros.replace(/^(\d{5})(\d)/, "$1-$2");
  if (numeros.length === 8) preencherCidade(numeros);
}

// ---------- Validação e envio ----------
const mensagensDeErro = {
  nome: "Informe seu nome completo.",
  passeio: "Escolha um passeio.",
  data: "Escolha uma data a partir de hoje.",
  pessoas: "Informe de 1 a 10 pessoas.",
  cep: "Informe os 8 números do CEP.",
  cidade: "Informe a cidade de saída.",
};

function marcarErro(campo, texto) {
  el(`erro-${campo.id}`).textContent = texto;
  if (texto) campo.setAttribute("aria-invalid", "true");
  else campo.removeAttribute("aria-invalid");
}

// Marca os erros e devolve o primeiro campo inválido (undefined se estiver tudo certo)
function validarFormulario() {
  nome.value = nome.value.trim();
  cidade.value = cidade.value.trim();
  const campos = [nome, passeio, data, pessoas, cep, cidade];
  campos.forEach((campo) => marcarErro(campo, campo.checkValidity() ? "" : mensagensDeErro[campo.id]));
  return campos.find((campo) => !campo.checkValidity());
}

// Simulação: sem back-end, os dados não saem do navegador
function enviarSolicitacao(evento) {
  evento.preventDefault();
  const confirmacao = el("confirmacao");
  confirmacao.hidden = true;

  const primeiroErro = validarFormulario();
  if (primeiroErro) {
    primeiroErro.focus();
    return;
  }

  const dia = data.value.split("-").reverse().join("/");
  const grupo = pessoas.value === "1" ? "1 pessoa" : `${pessoas.value} pessoas`;
  confirmacao.textContent = `Solicitação enviada com sucesso, ${nome.value}! ${acharPasseio(passeio.value).nome}, dia ${dia}, para ${grupo}.`;
  confirmacao.hidden = false;
  confirmacao.focus();

  form.reset();
  dicaCep.textContent = TEXTO_DICA_CEP;
  mostrarPrevisao();
}

// ---------- Menu (só em telas pequenas) ----------
function abrirMenu(aberto) {
  menu.classList.toggle("aberto", aberto);
  btnMenu.setAttribute("aria-expanded", aberto);
}

// ---------- Eventos ----------
botoesFiltro.forEach((botao) => botao.addEventListener("click", () => filtrar(botao)));
btnAtualizar.addEventListener("click", carregarTempo);
lista.addEventListener("click", ({ target }) => {
  const botao = target.closest("[data-reservar]");
  if (botao) reservar(botao.dataset.reservar);
});

passeio.addEventListener("change", mostrarPrevisao);
data.addEventListener("change", mostrarPrevisao);
cep.addEventListener("input", formatarCep);
form.addEventListener("input", ({ target }) => {
  if (target.checkValidity()) marcarErro(target, "");
});
form.addEventListener("submit", enviarSolicitacao);

btnMenu.addEventListener("click", () => abrirMenu(!menu.classList.contains("aberto")));
menu.addEventListener("click", ({ target }) => {
  if (target.closest("a")) abrirMenu(false);
});
document.addEventListener("keydown", ({ key }) => {
  if (key === "Escape" && menu.classList.contains("aberto")) {
    abrirMenu(false);
    btnMenu.focus();
  }
});

// ---------- Início ----------
el("ano-atual").textContent = new Date().getFullYear();
data.min = new Date().toLocaleDateString("sv-SE"); // formato aaaa-mm-dd no fuso local
passeios.forEach((p) => passeio.add(new Option(p.nome, p.id)));
mostrarCards("todos");
mostrarPrevisao();
carregarFotoHero();
carregarFotosDosCards();
carregarTempo();
