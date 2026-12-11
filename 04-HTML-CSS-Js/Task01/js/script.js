const raiz = document.documentElement;

const anoAtual = document.getElementById("ano-atual");
if (anoAtual) anoAtual.textContent = new Date().getFullYear();

// A+ / A-
const FONTE_MIN = 80;
const FONTE_MAX = 160;
const FONTE_PASSO = 10;
const btnAumentar = document.getElementById("btn-aumentar");
const btnDiminuir = document.getElementById("btn-diminuir");
// localStorage guarda as preferências entre as páginas
let tamanhoFonte = Number(localStorage.getItem("pc-fonte")) || 100;

function mudarFonte(passo) {
  tamanhoFonte = Math.min(FONTE_MAX, Math.max(FONTE_MIN, tamanhoFonte + passo));
  raiz.style.fontSize = `${tamanhoFonte}%`;
  // para o botão continuar focável
  btnAumentar?.setAttribute("aria-disabled", tamanhoFonte >= FONTE_MAX);
  btnDiminuir?.setAttribute("aria-disabled", tamanhoFonte <= FONTE_MIN);
  localStorage.setItem("pc-fonte", tamanhoFonte);
}

btnAumentar?.addEventListener("click", () => mudarFonte(FONTE_PASSO));
btnDiminuir?.addEventListener("click", () => mudarFonte(-FONTE_PASSO));
mudarFonte(0);

// Liga/desliga uma classe e atualiza o aria-pressed
function alternar(botao, alvo, classe) {
  const ativo = botao.getAttribute("aria-pressed") !== "true";
  botao.setAttribute("aria-pressed", ativo);
  alvo.classList.toggle(classe, ativo);
  return ativo;
}

// Alto contraste
const btnContraste = document.getElementById("btn-contraste");
if (btnContraste && localStorage.getItem("pc-contraste") === "1")
  alternar(btnContraste, raiz, "alto-contraste");
btnContraste?.addEventListener("click", () => {
  const ativo = alternar(btnContraste, raiz, "alto-contraste");
  localStorage.setItem("pc-contraste", ativo ? "1" : "0");
});

// Filtro da imagem
const btnFiltro = document.getElementById("btn-filtro-imagem");
const imagemBanner = document.getElementById("imagem-banner");
btnFiltro?.addEventListener("click", () =>
  alternar(btnFiltro, imagemBanner, "filtro-ativo"),
);

// Validação do formulário: erros aparecem em texto e são anunciados pelo leitor de tela
const form = document.getElementById("form-contato");
const resumo = document.getElementById("resumo-erros");
const confirmacao = document.getElementById("confirmacao");

const mensagens = {
  nome: {
    valueMissing: "Informe seu nome completo.",
    tooShort: "O nome precisa ter pelo menos 3 letras.",
  },
  cpf: {
    valueMissing: "Informe seu CPF.",
    patternMismatch:
      "CPF inválido. Use 11 números, por exemplo 000.000.000-00.",
  },
  nascimento: { valueMissing: "Informe sua data de nascimento." },
  email: {
    valueMissing: "Informe seu e-mail.",
    typeMismatch: "E-mail inválido. Exemplo: nome@provedor.com.br",
  },
  telefone: {
    valueMissing: "Informe um telefone com DDD.",
    patternMismatch: "Telefone inválido. Exemplo: (71) 99999-9999",
  },
  modalidade: { valueMissing: "Escolha a modalidade de interesse." },
  consentimento: {
    valueMissing:
      "É preciso autorizar o uso dos dados para enviarmos a resposta.",
  },
};

function textoDoErro(campo) {
  const tipo = [
    "valueMissing",
    "tooShort",
    "typeMismatch",
    "patternMismatch",
  ].find((t) => campo.validity[t]);
  return mensagens[campo.name]?.[tipo] || campo.validationMessage;
}

function rotuloDo(campo) {
  if (campo.id === "consentimento") return "Autorização de uso dos dados";
  if (campo.type === "radio")
    return campo.closest("fieldset").querySelector("legend").textContent;
  return form
    .querySelector(`label[for="${campo.id}"]`)
    .textContent.replace("*", "")
    .trim();
}

function marcarErro(campo, texto) {
  const p = document.getElementById(`erro-${campo.id}`);
  if (texto) campo.setAttribute("aria-invalid", "true");
  else campo.removeAttribute("aria-invalid");
  if (p) {
    p.textContent = texto;
    p.hidden = !texto;
  }
}

function mostrarResumo(erros) {
  resumo.innerHTML = "";
  const titulo = document.createElement("p");
  const qtd = erros.length === 1 ? "1 campo" : `${erros.length} campos`;
  titulo.innerHTML = `<strong>Há ${qtd} para corrigir:</strong>`;
  const lista = document.createElement("ul");

  erros.forEach(({ campo, texto }) => {
    const link = document.createElement("a");
    link.href = `#${campo.id}`;
    link.textContent = `${rotuloDo(campo)}: ${texto}`;
    link.addEventListener("click", (e) => {
      e.preventDefault();
      campo.focus();
    });
    const item = document.createElement("li");
    item.append(link);
    lista.append(item);
  });

  resumo.append(titulo, lista);
  resumo.hidden = false;
  resumo.focus();
}

if (form) {
  form.noValidate = true;

  // Ao corrigir um campo, o erro dele some
  form.addEventListener("input", (e) => {
    const campo = e.target;
    if (campo.type === "radio") {
      form
        .querySelectorAll(`[name="${campo.name}"]`)
        .forEach((r) => marcarErro(r, ""));
    } else if (campo.checkValidity()) {
      marcarErro(campo, "");
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    confirmacao.hidden = true;

    const erros = [];
    const gruposVistos = new Set();

    form.querySelectorAll("input, textarea").forEach((campo) => {
      if (campo.checkValidity()) {
        marcarErro(campo, "");
        return;
      }
      const texto = textoDoErro(campo);

      if (campo.type === "radio") {
        if (gruposVistos.has(campo.name)) return;
        gruposVistos.add(campo.name);
        form
          .querySelectorAll(`[name="${campo.name}"]`)
          .forEach((r) => marcarErro(r, texto));
      } else {
        marcarErro(campo, texto);
      }
      erros.push({ campo, texto });
    });

    if (erros.length > 0) {
      mostrarResumo(erros);
      return;
    }

    resumo.hidden = true;
    const primeiroNome = form.elements.nome.value.trim().split(" ")[0];
    confirmacao.textContent = `Obrigado, ${primeiroNome}! Recebemos sua solicitação e entraremos em contato em até 1 dia útil.`;
    confirmacao.hidden = false;
    confirmacao.focus();
    form.reset();
  });
}
