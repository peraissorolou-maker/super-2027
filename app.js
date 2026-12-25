/* =====================================================
   SUPER 2027

   Como este arquivo está dividido:
    1. Configurações      6. Tela Hoje
    2. Salvamento         7. Tela Metas
    3. Imagens            8. Tela Roda da vida
    4. Datas e ajudantes  9. Tela Mapa do ano
    5. Cálculos          10. Tela Revisões
                         11. Tela Mural
                         12. Backup
                         13. Dados de exemplo
                         14. Cliques, navegação e início
   ===================================================== */

/* ============ 1. CONFIGURAÇÕES ============ */

const ANO = 2027; // troque aqui para usar em outro ano
const NOME_DO_APP = "Super " + ANO;
const CHAVE_DADOS = "super" + ANO; // cada ano tem seus próprios dados

// Categorias iniciais. Depois você adiciona e exclui pelo próprio app.
const AREAS_PADRAO = [
  { id: "carreira",        nome: "Carreira",        emoji: "💼", cor: "#b9c4ee" },
  { id: "saude",           nome: "Saúde",           emoji: "🌿", cor: "#b7dcb5" },
  { id: "financas",        nome: "Finanças",        emoji: "💰", cor: "#dcc29a" },
  { id: "relacionamentos", nome: "Relacionamentos", emoji: "💞", cor: "#d9bfae" },
  { id: "lazer",           nome: "Lazer",           emoji: "🎈", cor: "#d3b494" },
  { id: "crescimento",     nome: "Crescimento",     emoji: "📚", cor: "#a9cbe8" },
  { id: "espiritualidade", nome: "Espiritualidade", emoji: "🕊️", cor: "#a8dcd6" },
  { id: "casa",            nome: "Casa",            emoji: "🏡", cor: "#c4a98f" },
  { id: "estudos",         nome: "Estudos",         emoji: "🎓", cor: "#9fc9c0" }
];

const HUMORES = [
  { emoji: "😞", nome: "Péssimo" },
  { emoji: "😕", nome: "Ruim" },
  { emoji: "😐", nome: "Normal" },
  { emoji: "🙂", nome: "Bom" },
  { emoji: "🤩", nome: "Incrível" }
];

const TEMPOS = [
  { id: "sol",     nome: "Sol",     emoji: "☀️", cor: "#e8d9a0" },
  { id: "nublado", nome: "Nublado", emoji: "☁️", cor: "#b8c0bc" },
  { id: "chuva",   nome: "Chuva",   emoji: "🌧️", cor: "#a9cbe8" },
  { id: "calor",   nome: "Calor",   emoji: "🥵", cor: "#d9a58a" },
  { id: "frio",    nome: "Frio",    emoji: "🥶", cor: "#d5ebf5" }
];

// Lista inicial de "quem eu vi". Dá para adicionar e remover pelo app.
const PESSOAS_PADRAO = [
  { id: "amigos",    nome: "Amigos",              emoji: "🧑‍🤝‍🧑" },
  { id: "familia",   nome: "Família",             emoji: "🏠" },
  { id: "colegas",   nome: "Colegas de trabalho", emoji: "💼" },
  { id: "professor", nome: "Professor",           emoji: "🍎" }
];

const LEITURAS = [
  { id: "livro",   nome: "Livro",   emoji: "📖" },
  { id: "artigo",  nome: "Artigo",  emoji: "📰" },
  { id: "escrita", nome: "Escrita", emoji: "✍️" }
];

// Cores do mapa: ler e escrever no mesmo dia tem uma cor própria
const CORES_DE_LEITURA = [
  { id: "livro",   nome: "Livro",             cor: "#a9cbe8" },
  { id: "artigo",  nome: "Artigo",            cor: "#b7dcb5" },
  { id: "escrita", nome: "Escrita",           cor: "#e8d9a0" },
  { id: "ambos",   nome: "Leitura + escrita", cor: "#d3a184" }
];

const TIPOS_DE_REVISAO = { semanal: "Semanal", mensal: "Mensal", trimestral: "Trimestral" };

const TELAS = [
  { id: "hoje",     nome: "Hoje",     icone: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>' },
  { id: "metas",    nome: "Metas",    icone: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>' },
  { id: "roda",     nome: "Roda",     icone: '<path d="M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9z"/><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/>' },
  { id: "mapa",     nome: "Mapa",     icone: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01"/>' },
  { id: "revisoes", nome: "Revisões", icone: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>' },
  { id: "anos",     nome: "Anos",     icone: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>' },
  { id: "mural",    nome: "Mural",    icone: '<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="9" cy="9" r="1.8"/><path d="m4 18 5-5 4 4 3-3 4 4"/>' }
];

/* ============ 2. SALVAMENTO (localStorage) ============ */

function dadosVazios() {
  return { dias: {}, metas: [], avaliacoes: [], revisoes: [], frases: [], metasAnteriores: [], areas: AREAS_PADRAO.map(area => ({ ...area })), estudosIncluido: true, pessoas: PESSOAS_PADRAO.map(p => ({ ...p })) };
}

function carregarDados() {
  const textoSalvo = localStorage.getItem(CHAVE_DADOS);
  if (!textoSalvo) return dadosVazios();
  try {
    const salvos = JSON.parse(textoSalvo);
    const completos = { ...dadosVazios(), ...salvos };
    // Quem já usava o app ganha "Estudos" uma única vez (se excluir, não volta)
    if (!salvos.estudosIncluido && !completos.areas.some(a => a.id === "estudos" || a.nome.toLowerCase() === "estudos")) {
      completos.areas.push({ ...AREAS_PADRAO.find(a => a.id === "estudos") });
    }
    return completos;
  } catch (erro) {
    // Guarda uma cópia para não perder nada se o texto estiver estragado
    localStorage.setItem(CHAVE_DADOS + "_copia_com_erro", textoSalvo);
    return dadosVazios();
  }
}

let dados = carregarDados();

function salvar() {
  try {
    localStorage.setItem(CHAVE_DADOS, JSON.stringify(dados));
  } catch (erro) {
    mostrarMensagem("Não consegui salvar. O armazenamento do navegador pode estar cheio.");
  }
}

/* ============ 3. IMAGENS (IndexedDB) ============ */

let promessaDoBanco = null;

function abrirBanco() {
  if (!promessaDoBanco) {
    promessaDoBanco = new Promise((resolver, rejeitar) => {
      const pedido = indexedDB.open(CHAVE_DADOS + "_mural", 1);
      pedido.onupgradeneeded = () => pedido.result.createObjectStore("imagens", { keyPath: "id" });
      pedido.onsuccess = () => resolver(pedido.result);
      pedido.onerror = () => rejeitar(pedido.error);
    });
  }
  return promessaDoBanco;
}

// Faz uma operação no banco. "operacao" recebe a "gaveta" de imagens.
async function usarImagens(modo, operacao) {
  const banco = await abrirBanco();
  return new Promise((resolver, rejeitar) => {
    const transacao = banco.transaction("imagens", modo);
    const pedido = operacao(transacao.objectStore("imagens"));
    transacao.oncomplete = () => resolver(pedido.result);
    transacao.onerror = transacao.onabort = () => rejeitar(transacao.error);
  });
}

const listarImagens = () => usarImagens("readonly", gaveta => gaveta.getAll());
const guardarImagem = imagem => usarImagens("readwrite", gaveta => gaveta.put(imagem));
const removerImagem = id => usarImagens("readwrite", gaveta => gaveta.delete(id));
const limparImagens = () => usarImagens("readwrite", gaveta => gaveta.clear());

/* ============ 4. DATAS E AJUDANTES ============ */

// Transforma uma data em texto "2027-03-15" (no fuso do seu computador)
function textoDaData(data) {
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");
  return `${data.getFullYear()}-${mes}-${dia}`;
}
const dataDoTexto = texto => new Date(texto + "T12:00:00");
const hojeTexto = () => textoDaData(new Date());

function somarDias(data, quantidade) {
  const novaData = new Date(data);
  novaData.setDate(novaData.getDate() + quantidade);
  return novaData;
}

// Quantos dias há entre duas datas em texto
function diasEntre(inicio, fim) {
  return Math.round((dataDoTexto(fim) - dataDoTexto(inicio)) / 86400000);
}

const dataCurta = texto => dataDoTexto(texto).toLocaleDateString("pt-BR");
const formatarNumero = numero => Number(numero).toLocaleString("pt-BR", { maximumFractionDigits: 2 });
// Dinheiro aparece como "R$ 500"; o resto como "7 livros"
const comUnidade = (numero, unidade) => unidade === "R$"
  ? `R$ ${formatarNumero(numero)}`
  : `${formatarNumero(numero)} ${limpar(unidade)}`;
const novoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const SEM_CATEGORIA = { id: "sem", nome: "Sem categoria", emoji: "📁", cor: "#b8c0bc" };
const buscarArea = id => dados.areas.find(area => area.id === id) || SEM_CATEGORIA;
const elemento = seletor => document.querySelector(seletor);

// Impede que um texto digitado seja interpretado como código HTML
function limpar(texto) {
  return String(texto ?? "").replace(/[&<>"']/g, letra =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[letra]));
}

let tempoDaMensagem;
function mostrarMensagem(texto) {
  const caixa = elemento("#mensagem");
  caixa.textContent = texto;
  caixa.classList.add("visivel");
  clearTimeout(tempoDaMensagem);
  tempoDaMensagem = setTimeout(() => caixa.classList.remove("visivel"), 3200);
}

function soltarConfete() {
  const tela = elemento("#confete");
  const pincel = tela.getContext("2d");
  tela.width = innerWidth;
  tela.height = innerHeight;
  const cores = ["#a9cbe8", "#b7dcb5", "#d3b494", "#8fbcd9", "#ffffff"];
  const pedacos = Array.from({ length: 170 }, (_, i) => ({
    x: innerWidth / 2, y: innerHeight * 0.45,
    velocidadeX: (Math.random() - 0.5) * 18,
    velocidadeY: -Math.random() * 16 - 3,
    giro: Math.random() * 6,
    cor: cores[i % cores.length]
  }));
  const comeco = performance.now();

  function desenhar(agora) {
    pincel.clearRect(0, 0, tela.width, tela.height);
    if (agora - comeco > 2800) return;
    for (const p of pedacos) {
      p.velocidadeY += 0.35;
      p.velocidadeX *= 0.985;
      p.x += p.velocidadeX;
      p.y += p.velocidadeY;
      p.giro += 0.2;
      pincel.save();
      pincel.translate(p.x, p.y);
      pincel.rotate(p.giro);
      pincel.fillStyle = p.cor;
      pincel.fillRect(-5, -3, 10, 6);
      pincel.restore();
    }
    requestAnimationFrame(desenhar);
  }
  requestAnimationFrame(desenhar);
}

/* Barras e anel: cada um começa no último valor mostrado e anima até o novo */
const valoresAnteriores = {};

function barra(chave, fracao) {
  return `<div class="barra"><span data-barra="${chave}" data-valor="${fracao}"></span></div>`;
}

function animarPreenchimentos() {
  const itens = document.querySelectorAll("[data-barra], [data-anel]");
  const aplicar = (item, valor) => {
    if (item.dataset.anel) item.style.strokeDashoffset = item.getAttribute("stroke-dasharray") * (1 - valor);
    else item.style.width = valor * 100 + "%";
  };
  itens.forEach(item => aplicar(item, valoresAnteriores[item.dataset.anel || item.dataset.barra] || 0));
  document.body.offsetWidth; // obriga o navegador a desenhar o valor inicial
  itens.forEach(item => {
    const valor = Number(item.dataset.valor);
    aplicar(item, valor);
    valoresAnteriores[item.dataset.anel || item.dataset.barra] = valor;
  });
}

function mensagemVazia(emoji, texto, botao = "") {
  return `<div class="vazio"><span class="emoji">${emoji}</span>${texto}<br>${botao}</div>`;
}

/* ============ 5. CÁLCULOS ============ */

function diaVazio() {
  return { intencao: "", prioridades: [0, 1, 2].map(() => ({ texto: "", feito: false })), humor: null, gratidao: "", vitoria: "" };
}
const lerDia = data => dados.dias[data] || diaVazio();

// Pega o dia para escrever nele (cria se ainda não existir)
function editarDia(data) {
  if (!dados.dias[data]) dados.dias[data] = diaVazio();
  return dados.dias[data];
}

// De 0 a 5: quantas partes do ritual foram preenchidas
function pontosDoDia(data) {
  const dia = dados.dias[data];
  if (!dia) return 0;
  return [
    dia.intencao.trim(),
    dia.prioridades.some(p => p.texto.trim()),
    dia.humor,
    dia.gratidao.trim(),
    dia.vitoria.trim()
  ].filter(Boolean).length;
}

const diasComCheckin = () => Object.keys(dados.dias).filter(data => pontosDoDia(data) > 0).sort();

function calcularSequencia() {
  const datas = diasComCheckin();

  // Sequência atual: se hoje ainda não foi feito, conta a partir de ontem
  let cursor = new Date();
  if (!pontosDoDia(textoDaData(cursor))) cursor = somarDias(cursor, -1);
  let atual = 0;
  while (pontosDoDia(textoDaData(cursor))) {
    atual++;
    cursor = somarDias(cursor, -1);
  }

  // Recorde: o maior trecho de dias seguidos de todo o histórico
  let recorde = 0, trecho = 0;
  datas.forEach((data, i) => {
    trecho = i > 0 && diasEntre(datas[i - 1], data) === 1 ? trecho + 1 : 1;
    recorde = Math.max(recorde, trecho);
  });

  return { atual, recorde };
}

function progressoDoAno() {
  const inicio = `${ANO}-01-01`;
  const total = diasEntre(inicio, `${ANO + 1}-01-01`);
  const passados = diasEntre(inicio, hojeTexto()) + 1;
  const dia = Math.min(Math.max(passados, 0), total);
  return { total, dia, fracao: dia / total, faltam: Math.max(diasEntre(hojeTexto(), inicio), 0), comecou: passados > 0 };
}

// Progresso de uma meta, de 0 a 1
function progressoDaMeta(meta) {
  if (meta.tipo === "numero") return Math.min(Math.max(meta.atual / meta.alvo, 0), 1) || 0;
  if (!meta.marcos.length) return 0;
  return meta.marcos.filter(m => m.feito).length / meta.marcos.length;
}

const porcento = fracao => Math.floor(fracao * 100) + "%";
const media = numeros => numeros.length ? numeros.reduce((soma, n) => soma + n, 0) / numeros.length : 0;

// Aplica uma mudança na meta e comemora se ela chegou a 100%
function mudarMeta(meta, mudanca) {
  const antes = progressoDaMeta(meta);
  mudanca(meta);
  const depois = progressoDaMeta(meta);
  if (depois >= 1 && antes < 1) {
    meta.concluidaEm = hojeTexto();
    soltarConfete();
    mostrarMensagem(`🎉 Meta concluída: ${meta.titulo}`);
  }
  if (depois < 1) meta.concluidaEm = null;
  salvar();
}

function revisaoSemanalAtrasada() {
  const semanais = dados.revisoes.filter(r => r.tipo === "semanal").map(r => r.data).sort();
  // Sem nenhuma revisão ainda, conta a partir do primeiro check-in
  const referencia = semanais.pop() || diasComCheckin()[0];
  return referencia ? diasEntre(referencia, hojeTexto()) > 7 : false;
}

/* ============ 6. TELA HOJE ============ */

let dataNaTela = hojeTexto();

function saudacao() {
  const hora = new Date().getHours();
  if (hora >= 5 && hora < 12) return "Bom dia ☀️";
  if (hora >= 12 && hora < 18) return "Boa tarde 🌤️";
  return "Boa noite 🌙";
}

function telaHoje() {
  dataNaTela = hojeTexto();
  const dia = lerDia(dataNaTela);
  const sequencia = calcularSequencia();
  const dataLonga = new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
  const pontos = pontosDoDia(dataNaTela);

  return `
    <header class="cabecalho">
      <div>
        <p class="suave">${dataLonga}</p>
        <h1>${saudacao()}</h1>
      </div>
      <div class="ritual">
        <p id="textoRitual">${textoDoRitual(pontos)}</p>
        ${barra("ritual", pontos / 5)}
      </div>
    </header>

    ${revisaoSemanalAtrasada() ? `
      <div class="aviso vidro">
        <span>📝 Sua revisão semanal está atrasada. Que tal 5 minutos para olhar a semana?</span>
        <a class="botao" href="#revisoes">Fazer revisão</a>
      </div>` : ""}

    <div class="bento">
      <section class="cartao vidro col-8">
        <h2>Intenção do dia</h2>
        <input type="text" class="campo-intencao" data-dia="intencao" value="${limpar(dia.intencao)}"
               placeholder="Hoje eu quero…" aria-label="Intenção do dia">
      </section>

      ${cartaoDoAno()}

      <section class="cartao vidro col-8">
        <h2>Foco do dia</h2>
        ${dia.prioridades.map((prioridade, i) => `
          <div class="prioridade ${prioridade.feito ? "feita" : ""}">
            <input type="checkbox" data-prioridade-feita="${i}" ${prioridade.feito ? "checked" : ""} aria-label="Concluir prioridade ${i + 1}">
            <input type="text" data-prioridade="${i}" value="${limpar(prioridade.texto)}" placeholder="Prioridade ${i + 1}" aria-label="Prioridade ${i + 1}">
          </div>`).join("")}
      </section>

      <section class="cartao vidro col-8">
        <h2>Como você está?</h2>
        <div class="humores">
          ${HUMORES.map((humor, i) => `
            <button class="humor ${dia.humor === i + 1 ? "escolhido" : ""}" data-acao="humor" data-valor="${i + 1}"
                    title="${humor.nome}" aria-label="${humor.nome}" aria-pressed="${dia.humor === i + 1}">${humor.emoji}</button>`).join("")}
        </div>
        ${graficoDeHumor()}
      </section>

      <section class="cartao vidro col-4">
        <h2>Sequência 🔥</h2>
        <p class="numero-grande" id="sequenciaAtual">${sequencia.atual}</p>
        <p>dias seguidos com check-in</p>
        <p class="suave pequeno">🏆 Recorde: <span id="sequenciaRecorde">${sequencia.recorde}</span></p>
      </section>

      <section class="cartao vidro col-12">
        <h2>Fechando o dia</h2>
        <div class="fechando">
          <label>Sou grata por…
            <textarea rows="3" data-dia="gratidao" placeholder="Algo bom que aconteceu">${limpar(dia.gratidao)}</textarea>
          </label>
          <label>Minha vitória de hoje
            <textarea rows="3" data-dia="vitoria" placeholder="Pode ser pequena!">${limpar(dia.vitoria)}</textarea>
          </label>
        </div>
      </section>

      <section class="cartao vidro col-12">
        <h2>Metas em destaque ⭐</h2>
        ${metasEmDestaque()}
      </section>
    </div>`;
}

const textoDoRitual = pontos => pontos === 5 ? "Ritual de hoje completo ✨" : `Ritual de hoje: ${pontos} de 5`;

function cartaoDoAno() {
  const ano = progressoDoAno();
  const circunferencia = 2 * Math.PI * 90;
  const centro = ano.comecou
    ? `<span class="numero-grande">${ano.dia}</span><span class="suave">de ${ano.total} dias</span>`
    : `<span class="numero-grande">${ano.faltam}</span><span class="suave">${ano.faltam === 1 ? "dia" : "dias"} para ${ANO}</span>`;
  const frase = ano.comecou
    ? `${porcento(ano.fracao)} de ${ANO} já passou`
    : "Aproveite para preparar suas metas!";

  return `
    <section class="cartao vidro col-4 linhas-2 anel-cartao">
      <h2>Seu ${ANO}</h2>
      <div class="anel">
        <svg viewBox="0 0 210 210">
          <defs>
            <linearGradient id="gradienteAnel" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#a9cbe8"/><stop offset=".55" stop-color="#b7dcb5"/><stop offset="1" stop-color="#d3b494"/>
            </linearGradient>
          </defs>
          <circle class="trilho" cx="105" cy="105" r="90"/>
          ${ano.fracao > 0 ? `<circle class="preenchido" cx="105" cy="105" r="90" data-anel="ano" data-valor="${ano.fracao}" stroke-dasharray="${circunferencia}"/>` : ""}
        </svg>
        <div class="anel-centro">${centro}</div>
      </div>
      <p class="suave">${frase}</p>
    </section>`;
}

function graficoDeHumor() {
  const colunas = [];
  for (let atras = 6; atras >= 0; atras--) {
    const data = somarDias(new Date(), -atras);
    const humor = lerDia(textoDaData(data)).humor;
    colunas.push(`
      <div title="${humor ? HUMORES[humor - 1].nome : "Sem registro"}">
        <div class="coluna-humor"><span class="${humor ? "cheia" : ""}" style="height:${humor ? humor * 20 : 6}%"></span></div>
        <div>${humor ? HUMORES[humor - 1].emoji : "·"}</div>
        <div>${data.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", "")}</div>
      </div>`);
  }
  return `<div class="grafico-humor">${colunas.join("")}</div>`;
}

function metasEmDestaque() {
  const destacadas = dados.metas.filter(meta => meta.destaque);
  if (!destacadas.length) {
    return mensagemVazia("⭐", "Marque a estrela em uma meta para ela aparecer aqui.",
      `<a class="botao" href="#metas">Ver metas</a>`) +
      (dados.metas.length ? "" : `<div class="vazio">Quer só conhecer o app? <button class="botao-suave" data-acao="carregar-exemplo">Carregar dados de exemplo</button></div>`);
  }

  return `<div class="destaques">${destacadas.map(meta => {
    const area = buscarArea(meta.area);
    const progresso = progressoDaMeta(meta);
    const proximoMarco = meta.tipo === "marcos" && meta.marcos.find(m => !m.feito);
    let botao = "";
    if (progresso >= 1) botao = `<p>🎉 Concluída!</p>`;
    else if (meta.tipo === "numero") botao = `<button class="botao" data-acao="somar" data-id="${meta.id}" data-valor="1">+1 ${meta.unidade === "R$" ? "real" : limpar(meta.unidade)}</button>`;
    else if (proximoMarco) botao = `<button class="botao" data-acao="proximo-marco" data-id="${meta.id}">✓ ${limpar(proximoMarco.texto)}</button>`;

    return `
      <div class="destaque">
        <span class="etiqueta" style="--cor:${area.cor}">${area.emoji} ${area.nome}</span>
        <h3>${limpar(meta.titulo)}</h3>
        ${barra("meta-" + meta.id, progresso)}
        <p class="suave pequeno">${porcento(progresso)} · ${descricaoDoAndamento(meta)}</p>
        ${botao}
      </div>`;
  }).join("")}</div>`;
}

function descricaoDoAndamento(meta) {
  if (meta.tipo === "numero") return `${formatarNumero(meta.atual)} de ${comUnidade(meta.alvo, meta.unidade)}`;
  return `${meta.marcos.filter(m => m.feito).length} de ${meta.marcos.length} marcos`;
}

// Atualiza ritual e sequência enquanto você digita (sem redesenhar a tela)
function atualizarResumoDoRitual() {
  const pontos = pontosDoDia(dataNaTela);
  const sequencia = calcularSequencia();
  elemento("#textoRitual").textContent = textoDoRitual(pontos);
  elemento('[data-barra="ritual"]').style.width = pontos * 20 + "%";
  valoresAnteriores.ritual = pontos / 5;
  elemento("#sequenciaAtual").textContent = sequencia.atual;
  elemento("#sequenciaRecorde").textContent = sequencia.recorde;
}

/* ============ 7. TELA METAS ============ */

let filtroDeArea = "todas";

function telaMetas() {
  const visiveis = dados.metas
    .filter(meta => filtroDeArea === "todas" || meta.area === filtroDeArea)
    .sort((a, b) => a.trimestre - b.trimestre);

  let lista;
  if (!dados.metas.length) {
    lista = `<section class="cartao vidro col-12">${mensagemVazia("🎯", "Você ainda não tem metas. Comece com uma só, a que mais importa.",
      `<button class="botao" data-acao="nova-meta">Criar minha primeira meta</button>`)}</section>`;
  } else if (!visiveis.length) {
    lista = `<section class="cartao vidro col-12">${mensagemVazia(buscarArea(filtroDeArea).emoji, "Nenhuma meta nesta área ainda.",
      `<button class="botao" data-acao="nova-meta" data-area="${filtroDeArea}">Criar meta aqui</button>`)}</section>`;
  } else {
    lista = visiveis.map(cartaoDeMeta).join("");
  }

  return `
    <header class="cabecalho">
      <h1>Metas de ${ANO}</h1>
      <div>
        <button class="botao-suave" data-acao="categorias">⚙ Categorias</button>
        <button class="botao" data-acao="nova-meta">+ Nova meta</button>
      </div>
    </header>
    <div class="filtros">
      <button class="botao-suave ${filtroDeArea === "todas" ? "ativo" : ""}" data-acao="filtrar" data-area="todas">Todas</button>
      ${dados.areas.map(area => `<button class="botao-suave ${filtroDeArea === area.id ? "ativo" : ""}" data-acao="filtrar" data-area="${area.id}">${area.emoji} ${area.nome}</button>`).join("")}
      <button class="botao-suave nova-categoria" data-acao="categorias">+ Nova categoria</button>
    </div>
    <div class="bento">
      <section class="cartao vidro col-12 resumo" id="resumoDasMetas">${resumoDasMetas()}</section>
      ${lista}
    </div>`;
}

function resumoDasMetas() {
  const geral = media(dados.metas.map(progressoDaMeta));
  const concluidas = dados.metas.filter(meta => progressoDaMeta(meta) >= 1).length;
  return `
    <div><p class="numero-grande">${porcento(geral)}</p><p class="suave">progresso geral</p></div>
    <div><p class="numero-grande">${concluidas}/${dados.metas.length}</p><p class="suave">metas concluídas</p></div>
    ${barra("geral", geral)}`;
}

function cartaoDeMeta(meta) {
  const area = buscarArea(meta.area);
  const progresso = progressoDaMeta(meta);

  const medida = meta.tipo === "numero"
    ? `<div class="contador">
         <button class="botao-icone" data-acao="somar" data-id="${meta.id}" data-valor="-1" aria-label="Diminuir">−</button>
         <input type="number" min="0" step="any" value="${meta.atual}" data-valor-meta="${meta.id}" aria-label="Valor atual">
         <button class="botao-icone" data-acao="somar" data-id="${meta.id}" data-valor="1" aria-label="Aumentar">+</button>
         <span class="suave pequeno">de ${comUnidade(meta.alvo, meta.unidade)}</span>
       </div>`
    : `<div>${meta.marcos.map(marco => `
         <label class="marco">
           <input type="checkbox" data-marco="${marco.id}" data-id="${meta.id}" ${marco.feito ? "checked" : ""}>
           <span>${limpar(marco.texto)}</span>
         </label>`).join("") || `<p class="suave pequeno">Sem marcos ainda. Edite a meta para adicionar.</p>`}</div>`;

  return `
    <article class="cartao vidro meta col-4 ${progresso >= 1 ? "concluida" : ""}" style="--cor:${area.cor}" data-cartao="${meta.id}">
      <div class="meta-topo">
        <span class="etiqueta" style="--cor:${area.cor}">${area.emoji} ${area.nome}</span>
        <span class="etiqueta">T${meta.trimestre}</span>
        <button class="estrela ${meta.destaque ? "ligada" : ""}" data-acao="estrela" data-id="${meta.id}"
                aria-label="Mostrar na tela Hoje" aria-pressed="${meta.destaque}">${meta.destaque ? "★" : "☆"}</button>
      </div>
      <h2>${limpar(meta.titulo)}</h2>
      ${meta.porque ? `<p class="suave pequeno">💡 ${limpar(meta.porque)}</p>` : ""}
      ${barra("meta-" + meta.id, progresso)}
      <p class="pequeno"><strong class="percentual">${porcento(progresso)}</strong></p>
      ${medida}
      <div class="meta-acoes">
        <button class="botao-texto" data-acao="editar-meta" data-id="${meta.id}">Editar</button>
        <button class="botao-texto" data-acao="excluir-meta" data-id="${meta.id}">Excluir</button>
      </div>
    </article>`;
}

// Atualiza só o que mudou em um cartão (assim o campo não perde o foco)
function atualizarCartaoDeMeta(meta) {
  const cartao = elemento(`[data-cartao="${meta.id}"]`);
  const progresso = progressoDaMeta(meta);
  cartao.classList.toggle("concluida", progresso >= 1);
  cartao.querySelector(".percentual").textContent = porcento(progresso);
  cartao.querySelector("[data-barra]").dataset.valor = progresso;
  const campo = cartao.querySelector("[data-valor-meta]");
  if (campo) campo.value = meta.atual;
  elemento("#resumoDasMetas").innerHTML = resumoDasMetas();
  animarPreenchimentos();
}

function abrirJanelaDeMeta(meta, areaSugerida) {
  const formulario = elemento("#formularioMeta");
  formulario.reset();
  elemento("#tituloJanelaMeta").textContent = meta ? "Editar meta" : "Nova meta";
  const campos = formulario.elements;
  // Meta de uma categoria excluída continua "Sem categoria" até você escolher outra
  const opcoes = meta && buscarArea(meta.area) === SEM_CATEGORIA ? [...dados.areas, { ...SEM_CATEGORIA, id: meta.area }] : dados.areas;
  campos.area.innerHTML = opcoes.map(area => `<option value="${area.id}">${area.emoji} ${area.nome}</option>`).join("");
  campos.id.value = meta?.id || "";
  campos.area.value = meta?.area || areaSugerida || dados.areas[0].id;
  if (meta) {
    campos.titulo.value = meta.titulo;
    campos.trimestre.value = meta.trimestre;
    campos.porque.value = meta.porque;
    campos.tipo.value = meta.tipo;
    campos.marcos.value = meta.marcos.map(m => m.texto).join("\n");
    campos.atual.value = meta.atual;
    campos.alvo.value = meta.alvo || "";
    campos.unidade.value = meta.unidade;
    campos.destaque.checked = meta.destaque;
  }
  mostrarCamposDoTipo();
  elemento("#janelaMeta").showModal();
}

function mostrarCamposDoTipo() {
  const porNumero = elemento("#campoTipo").value === "numero";
  elemento("#camposNumero").hidden = !porNumero;
  elemento("#camposMarcos").hidden = porNumero;
  elemento("#formularioMeta").elements.alvo.required = porNumero;
}

function salvarMetaDoFormulario(evento) {
  evento.preventDefault();
  const campos = evento.target.elements;
  if (!campos.titulo.value.trim()) return mostrarMensagem("Dê um título para a meta.");

  let meta = dados.metas.find(m => m.id === campos.id.value);
  const eNova = !meta;
  if (eNova) meta = { id: novoId(), marcos: [], concluidaEm: null, atual: 0, alvo: 0 };

  mudarMeta(meta, () => {
    const marcosAntigos = [...meta.marcos];
    Object.assign(meta, {
      titulo: campos.titulo.value.trim(),
      area: campos.area.value,
      trimestre: Number(campos.trimestre.value),
      porque: campos.porque.value.trim(),
      tipo: campos.tipo.value,
      atual: Number(campos.atual.value) || 0,
      alvo: Number(campos.alvo.value) || 0,
      unidade: campos.unidade.value.trim(),
      destaque: campos.destaque.checked,
      // Mantém marcados os marcos que continuam com o mesmo texto
      marcos: campos.marcos.value.split("\n").map(t => t.trim()).filter(Boolean).map(texto => {
        const posicao = marcosAntigos.findIndex(m => m.texto === texto);
        return posicao >= 0 ? marcosAntigos.splice(posicao, 1)[0] : { id: novoId(), texto, feito: false };
      })
    });
  });
  if (eNova) dados.metas.push(meta);
  salvar();
  elemento("#janelaMeta").close();
  renderizar();
}

/* ---------- Categorias (áreas da vida) ---------- */

const MINIMO_DE_CATEGORIAS = 3; // o gráfico radar precisa de pelo menos 3 pontas
const MAXIMO_DE_CATEGORIAS = 14;
const semSimbolos = texto => texto.replace(/[<>"'&]/g, "").trim();

function desenharListaDeCategorias() {
  elemento("#listaDeCategorias").innerHTML = dados.areas.map(area => `
    <div class="linha-lista">
      <span class="etiqueta" style="--cor:${area.cor}">${area.emoji} ${area.nome}</span>
      <button type="button" class="botao-texto" data-acao="excluir-categoria" data-id="${area.id}">Excluir</button>
    </div>`).join("");
}

function atualizarCategorias() {
  salvar();
  notasEmEdicao = null;
  if (filtroDeArea !== "todas" && !dados.areas.some(a => a.id === filtroDeArea)) filtroDeArea = "todas";
  desenharListaDeCategorias();
  renderizar();
  if (elemento("#janelaMeta").open) {
    const campo = elemento("#campoArea");
    const escolhida = campo.value;
    campo.innerHTML = dados.areas.map(area => `<option value="${area.id}">${area.emoji} ${area.nome}</option>`).join("");
    if (dados.areas.some(a => a.id === escolhida)) campo.value = escolhida;
  }
}

function salvarCategoria(evento) {
  evento.preventDefault();
  const campos = evento.target.elements;
  const nome = semSimbolos(campos.nome.value);
  if (!nome) return mostrarMensagem("Dê um nome para a categoria.");
  if (dados.areas.some(a => a.nome.toLowerCase() === nome.toLowerCase())) return mostrarMensagem("Essa categoria já existe.");
  if (dados.areas.length >= MAXIMO_DE_CATEGORIAS) return mostrarMensagem(`O limite é de ${MAXIMO_DE_CATEGORIAS} categorias.`);
  dados.areas.push({ id: novoId(), nome, emoji: semSimbolos(campos.emoji.value) || "📌", cor: campos.cor.value });
  evento.target.reset();
  atualizarCategorias();
}

function excluirCategoria(id) {
  if (dados.areas.length <= MINIMO_DE_CATEGORIAS) return mostrarMensagem(`Mantenha pelo menos ${MINIMO_DE_CATEGORIAS} categorias.`);
  const area = buscarArea(id);
  const metas = dados.metas.filter(meta => meta.area === id).length;
  const aviso = metas ? `\n\nAs metas dela (${metas}) não serão apagadas: ficam como "Sem categoria".` : "";
  if (!confirm(`Excluir a categoria ${area.nome}?${aviso}`)) return;
  dados.areas = dados.areas.filter(a => a.id !== id);
  atualizarCategorias();
}

/* ============ 8. TELA RODA DA VIDA ============ */

let notasEmEdicao = null; // notas dos controles deslizantes

const avaliacoesOrdenadas = () => [...dados.avaliacoes].sort((a, b) => a.data.localeCompare(b.data));

function telaRoda() {
  const ultima = avaliacoesOrdenadas().pop();
  notasEmEdicao = notasEmEdicao || Object.fromEntries(dados.areas.map(area => [area.id, ultima?.notas[area.id] ?? 5]));

  return `
    <header class="cabecalho">
      <div>
        <h1>Roda da vida</h1>
        <p class="suave">Dê uma nota de 0 a 10 para cada área. Repita uma vez por mês para ver a evolução.</p>
      </div>
      <button class="botao-suave" data-acao="categorias">⚙ Categorias</button>
    </header>
    <div class="bento">
      <section class="cartao vidro col-5">
        <h2>Suas notas</h2>
        ${dados.areas.map(area => `
          <div class="deslizante">
            <div class="deslizante-titulo">
              <span>${area.emoji} ${area.nome}</span>
              <strong id="nota-${area.id}">${notasEmEdicao[area.id]}</strong>
            </div>
            <input type="range" min="0" max="10" step="1" value="${notasEmEdicao[area.id]}" data-nota="${area.id}" aria-label="Nota de ${area.nome}">
          </div>`).join("")}
        <button class="botao" data-acao="salvar-avaliacao">Salvar avaliação</button>
      </section>
      <section class="cartao vidro col-7" id="resultadoDaRoda">${resultadoDaRoda()}</section>
      <section class="cartao vidro col-12">
        <h2>Histórico</h2>
        ${avaliacoesOrdenadas().reverse().map(avaliacao => `
          <div class="linha-lista">
            <span>${dataCurta(avaliacao.data)}</span>
            <span>Média <strong>${formatarNumero(media(Object.values(avaliacao.notas)).toFixed(1))}</strong></span>
            <button class="botao-texto" data-acao="excluir-avaliacao" data-id="${avaliacao.id}">Excluir</button>
          </div>`).join("") || mensagemVazia("🧭", "Sua primeira avaliação vai aparecer aqui.")}
      </section>
    </div>`;
}

function resultadoDaRoda() {
  const historico = avaliacoesOrdenadas();
  const ultima = historico[historico.length - 1];
  // Se você mexeu nos controles, compara com a última salva; senão, com a penúltima
  const mudou = ultima && dados.areas.some(area => ultima.notas[area.id] !== notasEmEdicao[area.id]);
  const anterior = mudou ? ultima : historico[historico.length - 2];

  const menores = [...dados.areas].sort((a, b) => notasEmEdicao[a.id] - notasEmEdicao[b.id]).slice(0, 3);

  return `
    <h2>Seu equilíbrio${mudou ? " (ainda não salvo)" : ""}</h2>
    ${desenharRadar(notasEmEdicao, anterior?.notas)}
    <div class="legenda">
      <span style="color:var(--verde)">━ Agora</span>
      ${anterior ? `<span style="color:var(--azul)">┅ Avaliação de ${dataCurta(anterior.data)}</span>` : `<span>A comparação aparece a partir da 2ª avaliação</span>`}
    </div>
    <p class="numero-grande">${formatarNumero(media(Object.values(notasEmEdicao)).toFixed(1))}</p>
    <p class="suave">média geral</p>
    <h3 style="margin-top:14px">Onde dar mais carinho</h3>
    ${menores.map(area => `
      <div class="linha-lista">
        <span>${area.emoji} ${area.nome} · <strong>${notasEmEdicao[area.id]}</strong></span>
        ${dados.metas.some(meta => meta.area === area.id)
          ? `<span class="suave pequeno">já tem meta ✓</span>`
          : `<button class="botao-suave" data-acao="nova-meta" data-area="${area.id}">Criar meta</button>`}
      </div>`).join("")}`;
}

function desenharRadar(notas, notasAnteriores) {
  const centro = 200, raioMaximo = 140;
  const ponto = (indice, valor) => {
    const angulo = (Math.PI * 2 * indice) / dados.areas.length - Math.PI / 2;
    const raio = (valor / 10) * raioMaximo;
    return [centro + raio * Math.cos(angulo), centro + raio * Math.sin(angulo)];
  };
  const poligono = valores => dados.areas.map((area, i) => ponto(i, valores(area)).join(",")).join(" ");

  return `
    <svg class="radar" viewBox="-70 20 540 360" role="img" aria-label="Gráfico radar das categorias">
      <defs>
        <linearGradient id="gradienteRadar" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#a9cbe8"/><stop offset=".55" stop-color="#b7dcb5"/><stop offset="1" stop-color="#d3b494"/>
        </linearGradient>
      </defs>
      ${[2, 4, 6, 8, 10].map(n => `<polygon class="anel-grade" points="${poligono(() => n)}"/>`).join("")}
      ${dados.areas.map((area, i) => {
        const [x, y] = ponto(i, 10);
        const [textoX, textoY] = ponto(i, 11.4);
        const alinhamento = Math.abs(textoX - centro) < 10 ? "middle" : textoX > centro ? "start" : "end";
        return `<line class="raio-grade" x1="${centro}" y1="${centro}" x2="${x}" y2="${y}"/>
                <text x="${textoX}" y="${textoY + 4}" text-anchor="${alinhamento}">${area.emoji} ${area.nome} ${notas[area.id]}</text>`;
      }).join("")}
      <polygon class="atual" points="${poligono(area => notas[area.id])}"/>
      ${notasAnteriores ? `<polygon class="anterior" points="${poligono(area => notasAnteriores[area.id] ?? notas[area.id])}"/>` : ""}
    </svg>`;
}

/* ============ 9. TELA MAPA DO ANO ============ */

function telaMapa() {
  const checkins = diasComCheckin();
  const noAno = checkins.filter(data => data.startsWith(String(ANO))).length;
  const concluidas = dados.metas.filter(meta => progressoDaMeta(meta) >= 1).length;
  const ano = progressoDoAno();

  return `
    <header class="cabecalho"><h1>Mapa do ano</h1></header>
    <div class="bento">
      ${cartaoDeRegistro()}
      <section class="cartao vidro col-4">
        <h2>Dias de check-in</h2>
        <p class="numero-grande">${checkins.length}</p>
        <p class="suave">${noAno} dentro de ${ANO}</p>
      </section>
      <section class="cartao vidro col-4">
        <h2>Metas concluídas</h2>
        <p class="numero-grande">${concluidas}</p>
        <p class="suave">de ${dados.metas.length} ${dados.metas.length === 1 ? "meta" : "metas"}</p>
      </section>
      <section class="cartao vidro col-4">
        <h2>Progresso do ano</h2>
        <p class="numero-grande">${porcento(ano.fracao)}</p>
        ${barra("ano-mapa", ano.fracao)}
        <p class="suave">${ano.comecou ? `dia ${ano.dia} de ${ano.total}` : `faltam ${ano.faltam} dias para começar`}</p>
      </section>

      <section class="cartao vidro col-12">
        <h2>Constância nas últimas 53 semanas</h2>
        ${checkins.length ? "" : `<p class="suave" style="margin-bottom:12px">Faça seu primeiro check-in na tela Hoje para pintar o primeiro quadrado 🎨</p>`}
        <div class="rolagem">${mapaDeConstancia()}</div>
        <div class="legenda-mapa">Menos
          <span class="quadrado"></span><span class="quadrado nivel-1"></span><span class="quadrado nivel-2"></span><span class="quadrado nivel-3"></span><span class="quadrado nivel-4"></span>
        Mais</div>
      </section>

      ${mapaDoTempo()}
      ${mapaDoChoro()}
      ${mapaDeLeitura()}
      ${mapaDasPessoas()}

      ${[1, 2, 3, 4].map(cartaoDeTrimestre).join("")}
    </div>`;
}

// Desenha 53 semanas. "pintar" recebe a data e diz a classe, a cor e o texto de cada quadrado
function desenharMapa(pintar) {
  const hoje = dataDoTexto(hojeTexto());
  // Começa no domingo de 52 semanas atrás
  const inicio = somarDias(hoje, -hoje.getDay() - 52 * 7);
  let celulas = "";

  for (let semana = 0; semana < 53; semana++) {
    const domingo = somarDias(inicio, semana * 7);
    const mudouDeMes = domingo.getDate() <= 7;
    celulas += `<span class="mes">${mudouDeMes ? domingo.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "") : ""}</span>`;

    for (let diaDaSemana = 0; diaDaSemana < 7; diaDaSemana++) {
      const data = somarDias(domingo, diaDaSemana);
      const texto = textoDaData(data);
      const { classe = "", cor = "", titulo } = pintar(texto);
      const futuro = data > hoje ? "futuro" : "";
      celulas += `<span class="quadrado ${classe} ${futuro}" ${cor ? `style="background:${cor}"` : ""} title="${dataCurta(texto)}: ${titulo}"></span>`;
    }
  }
  return `<div class="mapa">${celulas}</div>`;
}

const mapaDeConstancia = () => desenharMapa(data => {
  const pontos = pontosDoDia(data);
  return { classe: "nivel-" + Math.min(pontos, 4), titulo: `${pontos} de 5` }; // 4 ou 5 = cor máxima
});

/* ---------- Registro do dia: tempo, choro e pessoas ---------- */

let dataDoRegistro = hojeTexto();
let filtroDePessoa = "todas";
let editandoPessoas = false;

const botaoDeEscolha = (acao, valor, texto, ligado) =>
  `<button class="botao-suave ${ligado ? "ativo escolhido" : ""}" data-acao="${acao}" data-valor="${valor}" aria-pressed="${ligado}">${texto}</button>`;

function cartaoDeRegistro() {
  const dia = lerDia(dataDoRegistro);
  const vistos = dia.pessoas || [];
  return `
    <section class="cartao vidro col-12 registro">
      <div class="registro-topo">
        <h2>Registro do dia</h2>
        <input type="date" id="dataDoRegistro" value="${dataDoRegistro}" max="${hojeTexto()}" aria-label="Dia do registro">
      </div>

      <h3>Como estava o tempo?</h3>
      <div class="filtros">${TEMPOS.map(t => botaoDeEscolha("tempo", t.id, `${t.emoji} ${t.nome}`, dia.tempo === t.id)).join("")}</div>

      <h3>Chorei?</h3>
      <div class="filtros">
        ${botaoDeEscolha("chorei", "sim", "😢 Sim", dia.chorou === true)}
        ${botaoDeEscolha("chorei", "nao", "😌 Não", dia.chorou === false)}
      </div>

      <h3>Leitura e escrita</h3>
      <div class="filtros">${LEITURAS.map(l => botaoDeEscolha("leitura", l.id, `${l.emoji} ${l.nome}`, (dia.leitura || []).includes(l.id))).join("")}</div>

      <h3>Quem eu vi?</h3>
      <div class="filtros">
        ${dados.pessoas.map(p => editandoPessoas
          ? `<button class="botao-suave" data-acao="excluir-pessoa" data-valor="${p.id}">✕ ${p.emoji} ${p.nome}</button>`
          : botaoDeEscolha("pessoa", p.id, `${p.emoji} ${p.nome}`, vistos.includes(p.id))).join("")}
        <button class="botao-texto" data-acao="editar-pessoas">${editandoPessoas ? "Concluir" : "Remover da lista"}</button>
      </div>
      <form class="nova-pessoa" id="formularioPessoa">
        <input name="nome" maxlength="25" required placeholder="Adicionar (ex.: Vizinhos)" aria-label="Nome">
        <button type="submit" class="botao-suave">+ Adicionar</button>
      </form>
    </section>`;
}

// Quantos dias, nas últimas 53 semanas, atendem à condição
function contarDias(condicao) {
  const limite = textoDaData(somarDias(new Date(), -(new Date().getDay() + 52 * 7)));
  return Object.entries(dados.dias).filter(([data, dia]) => data >= limite && condicao(dia)).length;
}

function cartaoDeMapa(titulo, mapa, legenda, extra = "") {
  return `
    <section class="cartao vidro col-12">
      <h2>${titulo}</h2>
      ${extra}
      <div class="rolagem">${mapa}</div>
      <div class="legenda-mapa">${legenda}</div>
    </section>`;
}

const itemDeLegenda = (cor, texto) => `<span class="quadrado" style="background:${cor}"></span><span>${texto}</span>`;

function mapaDoTempo() {
  const mapa = desenharMapa(data => {
    const tempo = TEMPOS.find(t => t.id === lerDia(data).tempo);
    return tempo ? { cor: tempo.cor, titulo: tempo.nome } : { titulo: "sem registro" };
  });
  return cartaoDeMapa("Mapa do tempo", mapa,
    TEMPOS.map(t => itemDeLegenda(t.cor, `${t.nome} (${contarDias(d => d.tempo === t.id)})`)).join(""));
}

function mapaDoChoro() {
  const mapa = desenharMapa(data => {
    const chorou = lerDia(data).chorou;
    if (chorou === true) return { cor: "#a9cbe8", titulo: "chorei" };
    if (chorou === false) return { cor: "#b7dcb5", titulo: "não chorei" };
    return { titulo: "sem registro" };
  });
  return cartaoDeMapa("Mapa do choro", mapa,
    itemDeLegenda("#a9cbe8", `Chorei (${contarDias(d => d.chorou === true)})`) +
    itemDeLegenda("#b7dcb5", `Não chorei (${contarDias(d => d.chorou === false)})`));
}

// Em qual grupo de cor o dia entra
function tipoDeLeitura(dia) {
  const feitos = dia.leitura || [];
  if (feitos.includes("escrita") && feitos.length > 1) return "ambos";
  return LEITURAS.find(l => feitos.includes(l.id))?.id;
}

function mapaDeLeitura() {
  const mapa = desenharMapa(data => {
    const dia = lerDia(data);
    const grupo = CORES_DE_LEITURA.find(c => c.id === tipoDeLeitura(dia));
    const titulo = LEITURAS.filter(l => (dia.leitura || []).includes(l.id)).map(l => l.nome).join(" + ");
    return grupo ? { cor: grupo.cor, titulo } : { titulo: "sem registro" };
  });
  return cartaoDeMapa("Mapa de leitura e escrita", mapa,
    CORES_DE_LEITURA.map(c => itemDeLegenda(c.cor, `${c.nome} (${contarDias(d => tipoDeLeitura(d) === c.id)})`)).join(""));
}

function mapaDasPessoas() {
  const mapa = desenharMapa(data => {
    const vistos = dados.pessoas.filter(p => (lerDia(data).pessoas || []).includes(p.id));
    const titulo = vistos.map(p => p.nome).join(", ") || "sem registro";
    if (filtroDePessoa !== "todas") {
      return { cor: vistos.some(p => p.id === filtroDePessoa) ? "#d3b494" : "", titulo };
    }
    return { classe: "nivel-" + Math.min(vistos.length, 4), titulo };
  });
  const filtros = `<div class="filtros">
    ${botaoDeEscolha("filtrar-pessoa", "todas", "Todos", filtroDePessoa === "todas")}
    ${dados.pessoas.map(p => botaoDeEscolha("filtrar-pessoa", p.id,
      `${p.emoji} ${p.nome} (${contarDias(d => (d.pessoas || []).includes(p.id))})`, filtroDePessoa === p.id)).join("")}
  </div>`;
  const legenda = filtroDePessoa === "todas" ? "Quanto mais cor, mais grupos de pessoas no dia" : itemDeLegenda("#d3b494", "Dia em que vi");
  return cartaoDeMapa("Mapa de quem eu vi", mapa, legenda, filtros);
}

// Muda algo no dia escolhido e redesenha
function registrar(mudanca) {
  mudanca(editarDia(dataDoRegistro));
  salvar();
  renderizar();
}

function salvarPessoa(evento) {
  evento.preventDefault();
  const nome = semSimbolos(evento.target.elements.nome.value);
  if (!nome) return mostrarMensagem("Escreva um nome.");
  if (dados.pessoas.some(p => p.nome.toLowerCase() === nome.toLowerCase())) return mostrarMensagem("Já está na lista.");
  dados.pessoas.push({ id: novoId(), nome, emoji: "👤" });
  salvar();
  renderizar();
}

function cartaoDeTrimestre(numero) {
  const meses = ["jan–mar", "abr–jun", "jul–set", "out–dez"][numero - 1];
  const metas = dados.metas.filter(meta => meta.trimestre === numero);
  return `
    <section class="cartao vidro col-3">
      <h2>T${numero} <span class="suave pequeno">${meses}</span></h2>
      ${metas.map(meta => `
        <div class="meta-trimestre">
          <p><span>${buscarArea(meta.area).emoji} ${limpar(meta.titulo)}</span><strong>${porcento(progressoDaMeta(meta))}</strong></p>
          ${barra("tri-" + meta.id, progressoDaMeta(meta))}
        </div>`).join("") || mensagemVazia("🌙", "Nada planejado ainda.")}
    </section>`;
}

/* ============ 10. TELA REVISÕES ============ */

function telaRevisoes() {
  const revisoes = [...dados.revisoes].sort((a, b) => b.data.localeCompare(a.data) || b.criadaEm - a.criadaEm);

  return `
    <header class="cabecalho">
      <div>
        <h1>Revisões</h1>
        <p class="suave">Parar para olhar o que passou ajuda a escolher o próximo passo.</p>
      </div>
    </header>
    <div class="bento">
      <section class="cartao vidro col-5">
        <h2>Nova revisão</h2>
        <form class="formulario" id="formularioRevisao">
          <label>Tipo
            <select name="tipo">${Object.entries(TIPOS_DE_REVISAO).map(([id, nome]) => `<option value="${id}">${nome}</option>`).join("")}</select>
          </label>
          <label>O que deu certo? <textarea name="certo" rows="3" required></textarea></label>
          <label>O que travou? <textarea name="travou" rows="3" required></textarea></label>
          <label>Qual é o meu foco para o próximo período? <textarea name="foco" rows="3" required></textarea></label>
          <label><span>Nota do período: <strong id="notaDaRevisao">7</strong></span>
            <input type="range" name="nota" min="1" max="10" value="7">
          </label>
          <button type="submit" class="botao">Salvar revisão</button>
        </form>
      </section>

      <div class="col-7">
        ${revisoes.map(revisao => `
          <article class="cartao vidro revisao">
            <div class="linha-lista">
              <span><span class="etiqueta">${TIPOS_DE_REVISAO[revisao.tipo]}</span> ${dataCurta(revisao.data)}</span>
              <strong>${revisao.nota}/10</strong>
            </div>
            <h3>O que deu certo?</h3><p class="texto-livre">${limpar(revisao.certo)}</p>
            <h3>O que travou?</h3><p class="texto-livre">${limpar(revisao.travou)}</p>
            <h3>Foco para o próximo período</h3><p class="texto-livre">${limpar(revisao.foco)}</p>
            <p style="text-align:right"><button class="botao-texto" data-acao="excluir-revisao" data-id="${revisao.id}">Excluir</button></p>
          </article>`).join("") || `<section class="cartao vidro">${mensagemVazia("📝", "Nenhuma revisão ainda. A primeira leva uns 5 minutinhos.")}</section>`}
      </div>
    </div>`;
}

function salvarRevisao(evento) {
  evento.preventDefault();
  const campos = evento.target.elements;
  dados.revisoes.push({
    id: novoId(), criadaEm: Date.now(), data: hojeTexto(),
    tipo: campos.tipo.value,
    certo: campos.certo.value.trim(),
    travou: campos.travou.value.trim(),
    foco: campos.foco.value.trim(),
    nota: Number(campos.nota.value)
  });
  salvar();
  renderizar();
  mostrarMensagem("Revisão salva. Mandou bem! 🙌");
}

/* ---------- Metas de anos anteriores ---------- */

const RESULTADOS = { concluida: "✅ Concluída", parcial: "🌓 Em parte", nao: "⏳ Não concluída" };
let anoSugerido = ANO - 1; // lembra o último ano digitado

// Cores dos gráficos: conferidas para quem tem daltonismo (sempre acompanham um texto)
const CORES_DE_RESULTADO = { concluida: "#52ad80", parcial: "#a8642f", nao: "#6f8fdc" };

const contarResultado = (metas, resultado) => metas.filter(meta => meta.resultado === resultado).length;
const taxaDeConclusao = metas => metas.length ? Math.round(contarResultado(metas, "concluida") / metas.length * 100) : 0;

const legendaDeResultados = () => `<div class="legenda-grafico">${Object.entries(RESULTADOS).map(([id, nome]) =>
  `<span><i style="background:${CORES_DE_RESULTADO[id]}"></i>${nome}</span>`).join("")}</div>`;

// Rosca: a proporção de cada resultado em todos os anos juntos
function graficoDeRosca(metas) {
  const partes = Object.keys(RESULTADOS).map(id => ({ id, total: contarResultado(metas, id) })).filter(p => p.total);
  let inicio = 0;
  const fatias = partes.map(parte => {
    const tamanho = parte.total / metas.length * 100;
    const folga = partes.length > 1 ? 0.8 : 0; // espaço entre as fatias
    const fatia = `<circle cx="21" cy="21" r="15.915" fill="none" stroke="${CORES_DE_RESULTADO[parte.id]}" stroke-width="6"
      stroke-dasharray="${Math.max(tamanho - folga, 0.5)} ${100 - Math.max(tamanho - folga, 0.5)}" stroke-dashoffset="${25 - inicio}">
      <title>${RESULTADOS[parte.id]}: ${parte.total} (${Math.round(tamanho)}%)</title></circle>`;
    inicio += tamanho;
    return fatia;
  }).join("");
  return `
    <div class="rosca">
      <svg viewBox="0 0 42 42" role="img" aria-label="${taxaDeConclusao(metas)}% das metas concluídas">${fatias}
        <text x="21" y="22.5" text-anchor="middle">${taxaDeConclusao(metas)}%</text></svg>
      <ul>${Object.entries(RESULTADOS).map(([id, nome]) =>
        `<li><i style="background:${CORES_DE_RESULTADO[id]}"></i>${nome}<strong>${contarResultado(metas, id)}</strong></li>`).join("")}</ul>
    </div>`;
}

// Uma barra por linha, dividida por resultado. O comprimento mostra a quantidade de metas
function barrasPorResultado(grupos) {
  const maior = Math.max(...grupos.map(g => g.metas.length));
  return grupos.map(grupo => `
    <div class="barra-grafico">
      <span class="rotulo">${grupo.rotulo}</span>
      <div class="trilho"><div class="pilha" style="width:${grupo.metas.length / maior * 100}%">
        ${Object.entries(RESULTADOS).map(([id, nome]) => {
          const total = contarResultado(grupo.metas, id);
          return total ? `<span style="flex:${total};background:${CORES_DE_RESULTADO[id]}" title="${nome}: ${total}"></span>` : "";
        }).join("")}
      </div></div>
      <span class="valor">${contarResultado(grupo.metas, "concluida")}/${grupo.metas.length}</span>
    </div>`).join("");
}

function graficoDeTaxa(anos) {
  return `<div class="colunas-grafico">${anos.map(ano => {
    const metas = dados.metasAnteriores.filter(meta => meta.ano === ano);
    const taxa = taxaDeConclusao(metas);
    return `
      <div class="coluna-grafico" title="${ano}: ${contarResultado(metas, "concluida")} de ${metas.length} concluídas">
        <span class="valor">${taxa}%</span>
        <div class="area-coluna"><span style="height:${taxa}%"></span></div>
        <span class="rotulo">${ano}</span>
      </div>`;
  }).join("")}</div>`;
}

function painelDosAnos() {
  const metas = dados.metasAnteriores;
  if (!metas.length) return "";
  const anos = [...new Set(metas.map(meta => meta.ano))].sort((a, b) => a - b);
  const porAno = anos.map(ano => ({ rotulo: ano, metas: metas.filter(meta => meta.ano === ano) }));
  // agrupa pelo nome, para categorias excluídas ficarem juntas em "Sem categoria"
  const categorias = {};
  metas.forEach(meta => {
    const area = buscarArea(meta.area);
    const rotulo = `${area.emoji} ${area.nome}`;
    (categorias[rotulo] ||= []).push(meta);
  });
  const porCategoria = Object.entries(categorias).map(([rotulo, lista]) => ({ rotulo, metas: lista }))
    .sort((a, b) => b.metas.length - a.metas.length);

  const numero = (titulo, valor, detalhe) => `
    <section class="cartao vidro col-3"><h2>${titulo}</h2><div class="numero-grande">${valor}</div><p class="suave pequeno">${detalhe}</p></section>`;

  return `
    <div class="bento painel-anos">
      ${numero("Metas registradas", metas.length, `em ${anos.length} ${anos.length === 1 ? "ano" : "anos"}`)}
      ${numero("Concluídas", contarResultado(metas, "concluida"), "do começo ao fim")}
      ${numero("Em parte", contarResultado(metas, "parcial"), "você avançou nelas")}
      ${numero("Taxa de conclusão", taxaDeConclusao(metas) + "%", "de todas as metas")}

      <section class="cartao vidro col-5"><h2>Resultado geral</h2>${graficoDeRosca(metas)}</section>
      <section class="cartao vidro col-7"><h2>Taxa de conclusão por ano</h2>${graficoDeTaxa(anos)}</section>
      <section class="cartao vidro col-6"><h2>Metas por ano</h2>${legendaDeResultados()}${barrasPorResultado(porAno)}</section>
      <section class="cartao vidro col-6"><h2>Metas por categoria</h2>${legendaDeResultados()}${barrasPorResultado(porCategoria)}</section>
    </div>`;
}

function telaAnos() {
  const anos = [...new Set(dados.metasAnteriores.map(meta => meta.ano))].sort((a, b) => b - a);

  return `
    <header class="cabecalho">
      <div>
        <h1>Anos anteriores</h1>
        <p class="suave">Registre o que você já quis e já conquistou. Ajuda a planejar ${ANO}.</p>
      </div>
    </header>
    ${painelDosAnos()}
    <div class="bento">
      <section class="cartao vidro col-5">
        <h2>Adicionar meta antiga</h2>
        <form class="formulario" id="formularioAnterior">
          <div class="linha-campos">
            <label>Ano <input name="ano" type="number" min="1900" max="${ANO - 1}" value="${anoSugerido}" required></label>
            <label>Categoria
              <select name="area">${dados.areas.map(area => `<option value="${area.id}">${area.emoji} ${area.nome}</option>`).join("")}</select>
            </label>
          </div>
          <label>Meta <input name="titulo" maxlength="100" required placeholder="Ex.: Aprender a cozinhar"></label>
          <label>Resultado
            <select name="resultado">${Object.entries(RESULTADOS).map(([id, nome]) => `<option value="${id}">${nome}</option>`).join("")}</select>
          </label>
          <label>O que aprendi (opcional) <textarea name="aprendizado" rows="3"></textarea></label>
          <button type="submit" class="botao">Guardar</button>
        </form>
      </section>

      <div class="col-7">
        ${anos.map(ano => {
          const metas = dados.metasAnteriores.filter(meta => meta.ano === ano);
          const concluidas = metas.filter(meta => meta.resultado === "concluida").length;
          return `
            <section class="cartao vidro revisao">
              <h2>${ano} <span class="suave pequeno">${concluidas} de ${metas.length} ${metas.length === 1 ? "concluída" : "concluídas"}</span></h2>
              ${metas.map(meta => `
                <div class="linha-lista">
                  <div class="detalhe">
                    <strong>${buscarArea(meta.area).emoji} ${limpar(meta.titulo)}</strong>
                    ${meta.aprendizado ? `<p class="suave pequeno">${limpar(meta.aprendizado)}</p>` : ""}
                  </div>
                  <select data-resultado="${meta.id}" aria-label="Resultado">
                    ${Object.entries(RESULTADOS).map(([id, nome]) => `<option value="${id}" ${meta.resultado === id ? "selected" : ""}>${nome}</option>`).join("")}
                  </select>
                  <button class="botao-texto" data-acao="excluir-anterior" data-id="${meta.id}">Excluir</button>
                </div>`).join("")}
            </section>`;
        }).join("") || `<section class="cartao vidro">${mensagemVazia("🕰️", "Nenhuma meta antiga ainda. Comece pelo ano passado.")}</section>`}
      </div>
    </div>`;
}

function salvarMetaAnterior(evento) {
  evento.preventDefault();
  const campos = evento.target.elements;
  if (!campos.titulo.value.trim()) return mostrarMensagem("Escreva a meta.");
  anoSugerido = Number(campos.ano.value);
  dados.metasAnteriores.push({
    id: novoId(), ano: anoSugerido,
    area: campos.area.value,
    titulo: campos.titulo.value.trim(),
    resultado: campos.resultado.value,
    aprendizado: campos.aprendizado.value.trim()
  });
  salvar();
  renderizar();
}

/* ============ 11. TELA MURAL ============ */

let enderecosDeImagens = []; // endereços temporários criados para mostrar as imagens

function telaMural() {
  return `
    <header class="cabecalho">
      <div>
        <h1>Mural de visão</h1>
        <p class="suave">Imagens e frases que te lembram por que vale a pena.</p>
      </div>
    </header>
    <div class="bento" style="margin-bottom:18px">
      <section class="cartao vidro col-6">
        <h2>Adicionar imagem</h2>
        <form class="formulario" id="formularioImagem">
          <input type="file" name="arquivo" accept="image/*" required aria-label="Escolher imagem">
          <input type="text" name="legenda" maxlength="120" placeholder="Legenda (opcional)" aria-label="Legenda">
          <button type="submit" class="botao">Adicionar imagem</button>
        </form>
      </section>
      <section class="cartao vidro col-6">
        <h2>Adicionar frase</h2>
        <form class="formulario" id="formularioFrase">
          <textarea name="frase" rows="3" maxlength="240" required placeholder="Uma frase que te inspira" aria-label="Frase"></textarea>
          <button type="submit" class="botao">Adicionar frase</button>
        </form>
      </section>
    </div>
    <div class="mural" id="itensDoMural"></div>`;
}

async function preencherMural() {
  let imagens = [];
  try {
    imagens = await listarImagens();
  } catch (erro) {
    mostrarMensagem("Este navegador não liberou o armazenamento de imagens.");
  }
  const mural = elemento("#itensDoMural");
  if (!mural) return; // você já mudou de tela

  enderecosDeImagens.forEach(URL.revokeObjectURL);
  enderecosDeImagens = [];

  const itens = [...imagens, ...dados.frases].sort((a, b) => b.criadaEm - a.criadaEm);
  mural.innerHTML = itens.map(item => {
    if (!item.arquivo) {
      return `
        <figure class="item-mural vidro">
          <button class="botao-icone remover" data-acao="excluir-frase" data-id="${item.id}" aria-label="Remover frase">✕</button>
          <blockquote>“${limpar(item.texto)}”</blockquote>
        </figure>`;
    }
    const endereco = URL.createObjectURL(item.arquivo);
    enderecosDeImagens.push(endereco);
    return `
      <figure class="item-mural vidro">
        <button class="botao-icone remover" data-acao="excluir-imagem" data-id="${item.id}" aria-label="Remover imagem">✕</button>
        <img src="${endereco}" alt="${limpar(item.legenda || "Imagem do mural")}" data-acao="ampliar" data-legenda="${limpar(item.legenda)}" tabindex="0">
        ${item.legenda ? `<figcaption>${limpar(item.legenda)}</figcaption>` : ""}
      </figure>`;
  }).join("");

  if (!itens.length) {
    mural.innerHTML = `<section class="cartao vidro">${mensagemVazia("🌌", "Seu mural está em branco. Adicione a primeira imagem ou frase acima.")}</section>`;
  }
}

async function salvarImagem(evento) {
  evento.preventDefault();
  const campos = evento.target.elements;
  const arquivo = campos.arquivo.files[0];
  if (!arquivo || !arquivo.type.startsWith("image/")) return mostrarMensagem("Escolha um arquivo de imagem.");
  try {
    await guardarImagem({ id: novoId(), arquivo, legenda: campos.legenda.value.trim(), criadaEm: Date.now() });
  } catch (erro) {
    return mostrarMensagem("Não consegui salvar a imagem. Tente uma menor.");
  }
  evento.target.reset();
  preencherMural();
}

function salvarFrase(evento) {
  evento.preventDefault();
  const texto = evento.target.elements.frase.value.trim();
  if (!texto) return;
  dados.frases.push({ id: novoId(), texto, criadaEm: Date.now() });
  salvar();
  evento.target.reset();
  preencherMural();
}

/* ============ 12. BACKUP (exportar e importar) ============ */

const lerComoTexto = arquivo => new Promise((resolver, rejeitar) => {
  const leitor = new FileReader();
  leitor.onload = () => resolver(leitor.result);
  leitor.onerror = () => rejeitar(leitor.error);
  leitor.readAsDataURL(arquivo);
});

// Transforma o texto "data:image/png;base64,..." de volta em imagem
function textoParaImagem(texto) {
  const [cabecalho, conteudo] = texto.split(",");
  const tipo = cabecalho.match(/^data:(image\/[\w.+-]+);base64$/)[1];
  const bytes = Uint8Array.from(atob(conteudo), letra => letra.charCodeAt(0));
  return new Blob([bytes], { type: tipo });
}

// Um arquivo só, com textos, números e imagens
async function exportarBackup() {
  try {
    const imagens = [];
    for (const imagem of await listarImagens()) {
      const { arquivo, ...resto } = imagem;
      imagens.push({ ...resto, conteudo: await lerComoTexto(arquivo) });
    }
    const backup = { app: CHAVE_DADOS, versao: 1, exportadoEm: new Date().toISOString(), dados, imagens };
    const nome = `backup-${CHAVE_DADOS}-${hojeTexto()}.json`;

    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([JSON.stringify(backup)], { type: "application/json" }));
    link.download = nome;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 60000);
    mostrarMensagem(`Backup criado: ${nome}`);
  } catch (erro) {
    console.warn(erro);
    mostrarMensagem("Não consegui criar o backup.");
  }
}

// Confere se o arquivo tem o formato esperado antes de mexer nos seus dados
function conferirBackup(backup) {
  if (backup?.app !== CHAVE_DADOS) throw new Error("não é um backup deste app");
  const { dados: novos, imagens } = backup;
  const listas = [novos?.metas, novos?.avaliacoes, novos?.revisoes, novos?.frases, imagens];
  listas.push(novos?.metasAnteriores ?? []); // backups antigos não têm essa lista
  if (!listas.every(Array.isArray) || typeof novos.dias !== "object") throw new Error("arquivo incompleto");

  const textoSeguro = t => typeof t === "string" && !/[<>"'&]/.test(t);
  const categoriaValida = a => textoSeguro(a.nome) && textoSeguro(a.emoji) && /^#[0-9a-f]{6}$/i.test(a.cor) && /^[\w-]+$/.test(a.id);
  if (novos.areas && !(novos.areas.length >= MINIMO_DE_CATEGORIAS && novos.areas.every(categoriaValida))) throw new Error("categoria inválida");
  if (!novos.avaliacoes.every(a => Object.values(a.notas).every(n => typeof n === "number"))) throw new Error("nota inválida");

  const pessoaValida = p => textoSeguro(p.nome) && textoSeguro(p.emoji) && /^[\w-]+$/.test(p.id);
  if (novos.pessoas && !(Array.isArray(novos.pessoas) && novos.pessoas.every(pessoaValida))) throw new Error("lista de pessoas inválida");

  // Números e códigos vão direto para a tela, então precisam ser mesmo números e códigos
  JSON.stringify(backup, (chave, valor) => {
    const numero = ["atual", "alvo", "trimestre", "nota", "humor", "criadaEm", "ano"].includes(chave);
    if (numero && valor !== null && typeof valor !== "number") throw new Error("número inválido");
    if (chave === "id" && !/^[\w-]+$/.test(valor)) throw new Error("código inválido");
    return valor;
  });
}

async function importarBackup(arquivo) {
  let backup, imagens;
  try {
    backup = JSON.parse(await arquivo.text());
    conferirBackup(backup);
    imagens = backup.imagens.map(({ conteudo, ...resto }) => ({ ...resto, arquivo: textoParaImagem(conteudo) }));
  } catch (erro) {
    console.warn(erro);
    return mostrarMensagem("Este arquivo não é um backup válido. Nada foi alterado.");
  }

  const quando = new Date(backup.exportadoEm).toLocaleString("pt-BR");
  const resumo = `${Object.keys(backup.dados.dias).length} dias, ${backup.dados.metas.length} metas e ${imagens.length} imagens`;
  if (!confirm(`Backup de ${quando}: ${resumo}.\n\nEle vai SUBSTITUIR o que está salvo neste aparelho. Continuar?`)) return;

  try {
    // Tudo em uma operação só: se der erro, as imagens antigas continuam
    await usarImagens("readwrite", gaveta => {
      gaveta.clear();
      imagens.forEach(imagem => gaveta.put(imagem));
      return gaveta.count();
    });
  } catch (erro) {
    console.warn(erro);
    return mostrarMensagem("Não consegui guardar as imagens. Nada foi alterado.");
  }
  dados = { ...dadosVazios(), ...backup.dados };
  salvar();
  notasEmEdicao = null;
  renderizar(true);
  mostrarMensagem("Backup importado ✅");
}

/* ============ 13. DADOS DE EXEMPLO ============ */

// Cria uma imagem colorida com um emoji, para o mural de exemplo
function criarImagemDeExemplo(emoji, cor1, cor2, altura) {
  const tela = document.createElement("canvas");
  tela.width = 600;
  tela.height = altura;
  const pincel = tela.getContext("2d");
  const degrade = pincel.createLinearGradient(0, 0, 600, altura);
  degrade.addColorStop(0, cor1);
  degrade.addColorStop(1, cor2);
  pincel.fillStyle = degrade;
  pincel.fillRect(0, 0, 600, altura);
  pincel.font = "180px serif";
  pincel.textAlign = "center";
  pincel.textBaseline = "middle";
  pincel.fillText(emoji, 300, altura / 2);
  return new Promise(resolver => tela.toBlob(resolver, "image/png"));
}

async function carregarExemplo() {
  const temDados = diasComCheckin().length || dados.metas.length || dados.revisoes.length || dados.frases.length || dados.avaliacoes.length || dados.metasAnteriores.length
    || JSON.stringify(dados.areas) !== JSON.stringify(AREAS_PADRAO);
  if (temDados && !confirm("Os dados de exemplo vão SUBSTITUIR tudo o que você já salvou, inclusive as imagens. Continuar?")) return;

  const hoje = new Date();
  const diasAtras = n => textoDaData(somarDias(hoje, -n));
  dados = dadosVazios();

  const intencoes = ["Ter calma", "Terminar o que comecei", "Cuidar de mim", "Estar presente"];
  const tarefas = ["Caminhar 30 min", "Responder e-mails", "Estudar 1 capítulo", "Ligar para a família", "Organizar a mesa", "Beber 2 L de água"];
  for (let n = 1; n <= 75; n++) {
    if ([13, 14, 29, 47, 48, 61].includes(n)) continue; // alguns dias sem check-in
    const dia = editarDia(diasAtras(n));
    dia.humor = 2 + ((n * 7) % 4);
    dia.intencao = intencoes[n % intencoes.length];
    if (n % 3 !== 0) dia.prioridades = [0, 1, 2].map(i => ({ texto: tarefas[(n + i) % tarefas.length], feito: (n + i) % 4 !== 0 }));
    if (n % 2 === 0 || n < 8) dia.gratidao = "Um café gostoso e uma boa conversa";
    if (n % 5 !== 0) dia.vitoria = "Fiz o que tinha planejado";
    dia.tempo = TEMPOS[(n * 3) % TEMPOS.length].id;
    dia.chorou = n % 11 === 0;
    dia.leitura = [["livro"], ["artigo"], ["livro", "escrita"], [], ["escrita"]][n % 5];
    dia.pessoas = PESSOAS_PADRAO.filter((p, i) => (n + i * 2) % (i + 2) === 0).map(p => p.id);
  }

  const marcos = (textos, feitos) => textos.map((texto, i) => ({ id: novoId(), texto, feito: i < feitos }));
  const meta = (titulo, area, trimestre, porque, extra) => ({
    id: novoId(), titulo, area, trimestre, porque, destaque: false, concluidaEm: null,
    tipo: "marcos", marcos: [], atual: 0, alvo: 0, unidade: "", ...extra
  });
  dados.metas = [
    meta("Ler 24 livros", "crescimento", 4, "Quero aprender e desacelerar das telas.", { tipo: "numero", atual: 7, alvo: 24, unidade: "livros", destaque: true }),
    meta("Juntar R$ 30.000", "financas", 4, "Ter segurança para fazer escolhas.", { tipo: "numero", atual: 8500, alvo: 30000, unidade: "R$", destaque: true }),
    meta("Correr meus primeiros 5 km", "saude", 2, "Ter mais disposição no dia a dia.", { marcos: marcos(["Comprar um tênis", "Caminhar 3x por semana", "Correr 2 km", "Correr 5 km"], 2), destaque: true }),
    meta("Lançar meu portfólio", "carreira", 1, "Abrir portas para novas oportunidades.", { marcos: marcos(["Escolher os projetos", "Escrever os textos", "Publicar o site"], 3), concluidaEm: diasAtras(5) }),
    meta("Deixar o quarto aconchegante", "casa", 3, "Descansar melhor.", { marcos: marcos(["Doar o que não uso", "Pintar a parede", "Trocar a iluminação"], 1) })
  ];

  const notas = valores => Object.fromEntries(dados.areas.map((area, i) => [area.id, valores[i] ?? 6]));
  dados.avaliacoes = [
    { id: novoId(), data: diasAtras(40), notas: notas([5, 4, 5, 7, 4, 6, 3, 5]) },
    { id: novoId(), data: diasAtras(9), notas: notas([7, 6, 6, 8, 4, 8, 5, 5]) }
  ];

  const revisao = (tipo, atras, certo, travou, foco, nota) =>
    ({ id: novoId(), criadaEm: Date.now() - atras, tipo, data: diasAtras(atras), certo, travou, foco, nota });
  dados.revisoes = [
    revisao("mensal", 24, "Mantive a rotina de leitura.", "Dormi tarde muitas vezes.", "Arrumar o horário de sono.", 7),
    revisao("semanal", 10, "Caminhei três vezes e publiquei o portfólio.", "Muita coisa de última hora.", "Planejar a semana no domingo.", 8)
  ];

  dados.metasAnteriores = [
    { id: novoId(), ano: ANO - 1, area: "saude", titulo: "Caminhar toda semana", resultado: "concluida", aprendizado: "Marcar horário fixo ajudou." },
    { id: novoId(), ano: ANO - 1, area: "financas", titulo: "Criar reserva de emergência", resultado: "parcial", aprendizado: "" },
    { id: novoId(), ano: ANO - 2, area: "lazer", titulo: "Fazer uma viagem de trem", resultado: "nao", aprendizado: "Faltou planejar com antecedência." }
  ];
  dados.frases = [
    { id: novoId(), texto: "Um pouco todo dia vira muito no fim do ano.", criadaEm: Date.now() - 1 },
    { id: novoId(), texto: "Feito é melhor que perfeito.", criadaEm: Date.now() - 3 }
  ];
  salvar();

  try {
    await limparImagens();
    const exemplos = [
      ["✈️", "#8fbcd9", "#a9cbe8", 760, "A viagem dos sonhos"],
      ["🏃‍♀️", "#b7dcb5", "#d3b494", 480, "Meus primeiros 5 km"],
      ["🏡", "#a9cbe8", "#b7dcb5", 600, "Um lar com a minha cara"]
    ];
    for (const [i, [emoji, cor1, cor2, altura, legenda]] of exemplos.entries()) {
      const arquivo = await criarImagemDeExemplo(emoji, cor1, cor2, altura);
      await guardarImagem({ id: novoId(), arquivo, legenda, criadaEm: Date.now() - i * 2 });
    }
  } catch (erro) {
    console.warn("Não foi possível criar as imagens de exemplo.", erro);
  }

  notasEmEdicao = null;
  renderizar(true);
  mostrarMensagem("Dados de exemplo carregados ✨");
}

async function apagarTudo() {
  if (!confirm("Apagar TODOS os seus dados e imagens deste app? Não dá para desfazer.")) return;
  localStorage.removeItem(CHAVE_DADOS);
  dados = dadosVazios();
  try { await limparImagens(); } catch (erro) { console.warn(erro); }
  notasEmEdicao = null;
  renderizar(true);
  mostrarMensagem("Tudo limpo. Um novo começo 🌱");
}

/* ============ 14. CLIQUES, NAVEGAÇÃO E INÍCIO ============ */

const DESENHOS = { hoje: telaHoje, metas: telaMetas, roda: telaRoda, mapa: telaMapa, revisoes: telaRevisoes, anos: telaAnos, mural: telaMural };

function telaAtual() {
  const nome = location.hash.slice(1);
  return DESENHOS[nome] ? nome : "hoje";
}

// Desenha a tela atual. "comAnimacao" só é verdadeiro ao trocar de tela.
function renderizar(comAnimacao = false) {
  const nome = telaAtual();
  const tela = elemento("#tela");
  tela.classList.toggle("entrando", comAnimacao);
  tela.innerHTML = DESENHOS[nome]();

  document.querySelectorAll(".menu-item").forEach(item => {
    const ativo = item.getAttribute("href") === "#" + nome;
    item.classList.toggle("ativo", ativo);
  });

  animarPreenchimentos();
  if (nome === "mural") preencherMural();
  // nos mapas, mostra as semanas mais recentes
  document.querySelectorAll(".rolagem").forEach(caixa => caixa.scrollLeft = 9999);
}

const buscarMeta = id => dados.metas.find(meta => meta.id === id);

// O que cada botão com data-acao faz
const ACOES = {
  "carregar-exemplo": carregarExemplo,
  "apagar-tudo": apagarTudo,
  "exportar": exportarBackup,
  "importar": () => elemento("#arquivoDeBackup").click(),

  "humor": botao => {
    const dia = editarDia(dataNaTela);
    dia.humor = Number(botao.dataset.valor);
    salvar();
    renderizar();
  },

  "nova-meta": botao => abrirJanelaDeMeta(null, botao.dataset.area),
  "editar-meta": botao => abrirJanelaDeMeta(buscarMeta(botao.dataset.id)),
  "excluir-meta": botao => {
    if (!confirm("Excluir esta meta?")) return;
    dados.metas = dados.metas.filter(meta => meta.id !== botao.dataset.id);
    salvar();
    renderizar();
  },
  "estrela": botao => {
    const meta = buscarMeta(botao.dataset.id);
    meta.destaque = !meta.destaque;
    salvar();
    renderizar();
  },
  "filtrar": botao => {
    filtroDeArea = botao.dataset.area;
    renderizar();
  },
  "somar": botao => {
    const meta = buscarMeta(botao.dataset.id);
    mudarMeta(meta, m => m.atual = Math.max(0, Math.round((m.atual + Number(botao.dataset.valor)) * 100) / 100));
    if (telaAtual() === "metas") atualizarCartaoDeMeta(meta);
    else renderizar();
  },
  "proximo-marco": botao => {
    mudarMeta(buscarMeta(botao.dataset.id), m => m.marcos.find(marco => !marco.feito).feito = true);
    renderizar();
  },
  "fechar-janela": botao => botao.closest("dialog").close(),

  "salvar-avaliacao": () => {
    // Uma avaliação por dia: se já houver uma de hoje, ela é substituída
    dados.avaliacoes = dados.avaliacoes.filter(a => a.data !== hojeTexto());
    dados.avaliacoes.push({ id: novoId(), data: hojeTexto(), notas: { ...notasEmEdicao } });
    salvar();
    renderizar();
    mostrarMensagem("Avaliação salva 🧭");
  },
  "excluir-avaliacao": botao => {
    if (!confirm("Excluir esta avaliação?")) return;
    dados.avaliacoes = dados.avaliacoes.filter(a => a.id !== botao.dataset.id);
    notasEmEdicao = null;
    salvar();
    renderizar();
  },
  "excluir-revisao": botao => {
    if (!confirm("Excluir esta revisão?")) return;
    dados.revisoes = dados.revisoes.filter(r => r.id !== botao.dataset.id);
    salvar();
    renderizar();
  },
  "tempo": botao => registrar(dia => dia.tempo = dia.tempo === botao.dataset.valor ? null : botao.dataset.valor),
  "chorei": botao => registrar(dia => {
    const resposta = botao.dataset.valor === "sim";
    dia.chorou = dia.chorou === resposta ? null : resposta; // clicar de novo desmarca
  }),
  "pessoa": botao => registrar(dia => {
    const id = botao.dataset.valor;
    const vistos = dia.pessoas || [];
    dia.pessoas = vistos.includes(id) ? vistos.filter(p => p !== id) : [...vistos, id];
  }),
  "leitura": botao => registrar(dia => {
    const id = botao.dataset.valor;
    const feitos = dia.leitura || [];
    dia.leitura = feitos.includes(id) ? feitos.filter(l => l !== id) : [...feitos, id];
  }),
  "editar-pessoas": () => { editandoPessoas = !editandoPessoas; renderizar(); },
  "excluir-pessoa": botao => {
    if (!confirm("Remover da lista? Os registros dela deixam de aparecer no mapa.")) return;
    dados.pessoas = dados.pessoas.filter(p => p.id !== botao.dataset.valor);
    filtroDePessoa = "todas";
    salvar();
    renderizar();
  },
  "filtrar-pessoa": botao => { filtroDePessoa = botao.dataset.valor; renderizar(); },
  "categorias": () => {
    desenharListaDeCategorias();
    elemento("#janelaCategorias").showModal();
  },
  "excluir-categoria": botao => excluirCategoria(botao.dataset.id),
  "excluir-anterior": botao => {
    if (!confirm("Excluir esta meta antiga?")) return;
    dados.metasAnteriores = dados.metasAnteriores.filter(meta => meta.id !== botao.dataset.id);
    salvar();
    renderizar();
  },
  "excluir-frase": botao => {
    if (!confirm("Remover esta frase?")) return;
    dados.frases = dados.frases.filter(f => f.id !== botao.dataset.id);
    salvar();
    preencherMural();
  },
  "excluir-imagem": async botao => {
    if (!confirm("Remover esta imagem?")) return;
    await removerImagem(botao.dataset.id);
    preencherMural();
  },
  "ampliar": imagem => {
    elemento("#imagemAmpliada").src = imagem.src;
    elemento("#imagemAmpliada").alt = imagem.alt;
    elemento("#legendaAmpliada").textContent = imagem.dataset.legenda;
    elemento("#janelaImagem").showModal();
  }
};

document.addEventListener("click", evento => {
  const alvo = evento.target.closest("[data-acao]");
  if (alvo) ACOES[alvo.dataset.acao](alvo);
  // Clicar fora da imagem ampliada fecha a janela
  if (evento.target.id === "janelaImagem") evento.target.close();
});

document.addEventListener("keydown", evento => {
  if (evento.key === "Enter" && evento.target.matches('img[data-acao="ampliar"]')) ACOES.ampliar(evento.target);
});

// Enquanto você digita ou arrasta
document.addEventListener("input", evento => {
  const campo = evento.target;

  if (campo.dataset.dia) {
    editarDia(dataNaTela)[campo.dataset.dia] = campo.value;
    salvar();
    atualizarResumoDoRitual();
  }
  if (campo.dataset.prioridade) {
    editarDia(dataNaTela).prioridades[campo.dataset.prioridade].texto = campo.value;
    salvar();
    atualizarResumoDoRitual();
  }
  if (campo.dataset.nota) {
    notasEmEdicao[campo.dataset.nota] = Number(campo.value);
    elemento("#nota-" + campo.dataset.nota).textContent = campo.value;
    elemento("#resultadoDaRoda").innerHTML = resultadoDaRoda();
  }
  if (campo.name === "nota") elemento("#notaDaRevisao").textContent = campo.value;
});

// Quando uma caixinha é marcada ou um valor é confirmado
document.addEventListener("change", evento => {
  const campo = evento.target;

  if (campo.dataset.prioridadeFeita) {
    editarDia(dataNaTela).prioridades[campo.dataset.prioridadeFeita].feito = campo.checked;
    campo.parentElement.classList.toggle("feita", campo.checked);
    salvar();
  }
  if (campo.dataset.marco) {
    const meta = buscarMeta(campo.dataset.id);
    mudarMeta(meta, m => m.marcos.find(marco => marco.id === campo.dataset.marco).feito = campo.checked);
    atualizarCartaoDeMeta(meta);
  }
  if (campo.dataset.valorMeta) {
    const meta = buscarMeta(campo.dataset.valorMeta);
    mudarMeta(meta, m => m.atual = Math.max(0, Number(campo.value) || 0));
    atualizarCartaoDeMeta(meta);
  }
  if (campo.id === "campoTipo") mostrarCamposDoTipo();
  if (campo.id === "dataDoRegistro" && campo.value) {
    dataDoRegistro = campo.value > hojeTexto() ? hojeTexto() : campo.value;
    renderizar();
  }
  if (campo.dataset.resultado) {
    dados.metasAnteriores.find(meta => meta.id === campo.dataset.resultado).resultado = campo.value;
    salvar();
    renderizar();
  }
  if (campo.id === "arquivoDeBackup" && campo.files[0]) {
    importarBackup(campo.files[0]);
    campo.value = ""; // permite escolher o mesmo arquivo de novo
  }
});

document.addEventListener("submit", evento => {
  // getAttribute porque o formulário de meta tem um campo chamado "id"
  const id = evento.target.getAttribute("id");
  if (id === "formularioMeta") salvarMetaDoFormulario(evento);
  if (id === "formularioRevisao") salvarRevisao(evento);
  if (id === "formularioImagem") salvarImagem(evento);
  if (id === "formularioFrase") salvarFrase(evento);
  if (id === "formularioPessoa") salvarPessoa(evento);
  if (id === "formularioCategoria") salvarCategoria(evento);
  if (id === "formularioAnterior") salvarMetaAnterior(evento);
});

// Brilho que acompanha o mouse nos cartões
document.addEventListener("pointermove", evento => {
  const cartao = evento.target.closest(".cartao");
  if (!cartao) return;
  const caixa = cartao.getBoundingClientRect();
  cartao.style.setProperty("--mx", evento.clientX - caixa.left + "px");
  cartao.style.setProperty("--my", evento.clientY - caixa.top + "px");
});

window.addEventListener("hashchange", () => {
  dataDoRegistro = hojeTexto(); // ao voltar ao mapa, começa em hoje
  editandoPessoas = false;
  notasEmEdicao = null;
  renderizar(true);
  window.scrollTo(0, 0);
});

// Se o app ficou aberto e virou o dia, atualiza a tela
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && dataNaTela !== hojeTexto()) {
    dataNaTela = hojeTexto();
    renderizar();
  }
});

// Se o app estiver aberto em duas abas, uma não apaga o que a outra salvou
window.addEventListener("storage", evento => {
  if (evento.key === CHAVE_DADOS) {
    dados = carregarDados();
    renderizar();
  }
});

function iniciar() {
  document.title = NOME_DO_APP;
  elemento("#nomeDoApp").textContent = NOME_DO_APP;
  elemento("#menuItens").innerHTML = TELAS.map(tela =>
    `<a class="menu-item" href="#${tela.id}"><svg viewBox="0 0 24 24">${tela.icone}</svg><span>${tela.nome}</span></a>`).join("");
  renderizar(true);

  // Publicado na internet: guarda o app no aparelho para abrir sem conexão
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("sw.js").catch(erro => console.warn(erro));
  }
  // Pede ao navegador para não apagar seus dados quando faltar espaço
  navigator.storage?.persist?.();
}

iniciar();
