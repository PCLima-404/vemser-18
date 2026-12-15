"use strict";

// Só busca e organiza os dados. Quem mostra na tela é o script.js.

async function buscarJson(url) {
  const resposta = await fetch(url);
  if (!resposta.ok) throw new Error(`Erro ${resposta.status} em ${url}`);
  return resposta.json();
}

// ---------- Open-Meteo: tempo de agora e previsão de 16 dias ----------
function buscarTempo({ lat, lon }) {
  const parametros = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: "temperature_2m,weather_code",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
    timezone: "America/Bahia",
    forecast_days: 16,
  });
  return buscarJson(`https://api.open-meteo.com/v1/forecast?${parametros}`);
}

// Traduz o código de tempo (padrão WMO) devolvido pela API
function descreverTempo(codigo) {
  if (codigo === 0) return "céu limpo";
  if (codigo <= 2) return "sol e nuvens";
  if (codigo === 3) return "nublado";
  if (codigo <= 48) return "neblina";
  if (codigo <= 57) return "garoa";
  if (codigo <= 67) return "chuva";
  if (codigo <= 86) return "pancadas de chuva";
  return "trovoadas";
}

// ---------- Wikimedia Commons: fotos com autor e licença ----------
// Uma requisição traz várias fotos. Devolve { título: { url, pagina, credito } }
async function buscarFotos(titulos, largura) {
  const parametros = new URLSearchParams({
    action: "query",
    titles: titulos.join("|"),
    prop: "imageinfo",
    iiprop: "url|extmetadata",
    iiextmetadatafilter: "Artist|LicenseShortName",
    iiurlwidth: largura,
    format: "json",
    formatversion: 2,
    origin: "*", // libera o acesso de outros sites (CORS)
  });
  const { query } = await buscarJson(`https://commons.wikimedia.org/w/api.php?${parametros}`);

  const fotosPorTitulo = {};
  query.pages.forEach(({ title, imageinfo }) => {
    if (!imageinfo) return; // arquivo não encontrado
    const [{ thumburl, descriptionurl, extmetadata }] = imageinfo;
    const autor = textoSemHtml(extmetadata.Artist?.value) || "autor não informado";
    const licenca = extmetadata.LicenseShortName?.value ?? "ver licença";
    fotosPorTitulo[title] = { url: thumburl, pagina: descriptionurl, credito: `${autor}, ${licenca}` };
  });
  return fotosPorTitulo;
}

// O nome do autor vem com HTML; aqui fica só o texto
function textoSemHtml(html = "") {
  return new DOMParser().parseFromString(html, "text/html").body.textContent.trim();
}

// ---------- ViaCEP: cidade a partir do CEP ----------
// Devolve "Cidade/UF" ou null se o CEP não existir
async function buscarCidade(cep) {
  const endereco = await buscarJson(`https://viacep.com.br/ws/${cep}/json/`);
  return endereco.erro ? null : `${endereco.localidade}/${endereco.uf}`;
}
