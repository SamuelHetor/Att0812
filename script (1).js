// Loot Box de Cachorros

const URL_API = "https://dog.ceo/api/breeds/image/random";
const TEMPO_LIMITE_MS = 8000;

// Elementos da tela
const carta = document.querySelector("#carta");
const foto = document.querySelector("#foto");
const raca = document.querySelector("#raca");
const raridade = document.querySelector("#raridade");
const mensagem = document.querySelector("#mensagem");
const botao = document.querySelector("#botao");

// TODO 1: busca um cachorro na API e retorna a URL da imagem.
async function buscarCachorro() {
  const resposta = await fetch(URL_API, {
    signal: AbortSignal.timeout(TEMPO_LIMITE_MS),
  });

  if (!resposta.ok) {
    throw new Error(`A API respondeu com erro HTTP ${resposta.status}.`);
  }

  const dados = await resposta.json();

  if (dados.status !== "success") {
    throw new Error("A API não retornou sucesso.");
  }

  return dados.message;
}

// TODO 2: descobre a raça a partir da URL da imagem.
// ".../breeds/hound-afghan/n02088094_1003.jpg" -> "hound (afghan)"
// ".../breeds/pug/n02110958_1.jpg"             -> "pug"
function extrairRaca(url) {
  const partes = url.split("/");
  const pasta = partes[partes.indexOf("breeds") + 1]; // ex.: "hound-afghan"
  const [principal, ...variacao] = pasta.split("-");

  return variacao.length > 0
    ? `${principal} (${variacao.join(" ")})`
    : principal;
}

// TODO 3: sorteia a raridade (comum 70% | raro 20% | épico 8% | lendário 2%)
function sortearRaridade() {
  const sorteio = Math.random();

  if (sorteio < 0.70) return { classe: "comum", nome: "Comum" };
  if (sorteio < 0.90) return { classe: "raro", nome: "Raro" };
  if (sorteio < 0.98) return { classe: "epico", nome: "Épico" };
  return { classe: "lendario", nome: "Lendário" };
}

// Espera a imagem carregar antes de revelar a carta
function carregarImagem(url) {
  return new Promise((resolve, reject) => {
    foto.onload = resolve;
    foto.onerror = () => reject(new Error("A imagem não carregou."));
    foto.src = url;
  });
}

// Converte o erro técnico em uma mensagem clara para o usuário
function mensagemDeErro(erro) {
  if (erro.name === "TimeoutError") {
    return "A API demorou demais para responder. Tente novamente.";
  }
  if (erro instanceof TypeError) {
    return "Não foi possível conectar. Verifique sua internet e tente novamente.";
  }
  return `Não foi possível abrir o pacote: ${erro.message} Tente novamente.`;
}

// TODOs 4 e 5: junta tudo, com tratamento de erros
async function abrirPacote() {
  // a) botão desabilitado, carta tremendo, mensagem de espera
  botao.disabled = true;
  carta.className = "carta fechada abrindo";
  mensagem.textContent = "Abrindo...";

  try {
    // b) busca o cachorro e espera a imagem carregar
    const url = await buscarCachorro();
    await carregarImagem(url);

    // c) preenche raça, raridade e alt da foto
    const nomeRaca = extrairRaca(url);
    const sorteada = sortearRaridade();

    raca.textContent = nomeRaca;
    raridade.textContent = sorteada.nome;
    foto.alt = `Foto de um cachorro da raça ${nomeRaca}`;

    // d) revela a carta
    carta.className = "carta revelada " + sorteada.classe;
    mensagem.textContent = `Você tirou uma carta ${sorteada.nome}!`;
  } catch (erro) {
    console.error(erro);
    carta.className = "carta fechada";
    mensagem.textContent = mensagemDeErro(erro);
  } finally {
    botao.disabled = false;
  }
}

botao.addEventListener("click", abrirPacote);
