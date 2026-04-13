const denuncias = [
  {
    titulo: "Queimada ilegal",
    descricao: "Fogo iniciado em terreno baldio próximo a residências.",
    local: "São Paulo - SP, Capão Redondo",
    data: "02/04/2026",
    imagem: "../img/queimadaIlegal.webp",
    status: "Aberta"
  },
  {
    titulo: "Descarte irregular",
    descricao: "Grande quantidade de lixo descartada em área verde.",
    local: "São Paulo - SP, Itaquera",
    data: "28/03/2026",
    imagem: "../img/descarte-irregular.avif",
    status: "Aberta"
  },
  {
    titulo: "Poluição sonora",
    descricao: "Som alto durante toda a madrugada.",
    local: "São Paulo - SP, Mooca",
    data: "25/03/2026",
    imagem: "../img/poluicaoSonora.jpeg",
    status: "Aberta"
  },
  {
    titulo: "Esgoto a céu aberto",
    descricao: "Vazamento constante de esgoto na rua.",
    local: "São Paulo - SP, Grajaú",
    data: "20/03/2026",
    imagem: "../img/aguaescura.png",
    status: "Aberta"
  },
  {
    titulo: "Árvore caída",
    descricao: "Árvore bloqueando parcialmente a via.",
    local: "São Paulo - SP, Santana",
    data: "18/03/2026",
    imagem: "../img/arvore-caida.jpg",
    status: "Aberta"
  },
  {
    titulo: "Buraco na via",
    descricao: "Buraco grande causando risco a motoristas.",
    local: "São Paulo - SP, Tatuapé",
    data: "15/03/2026",
    imagem: "../img/buraco-via.png",
    status: "Aberta"
  },
  {
    titulo: "Fiação exposta",
    descricao: "Cabos elétricos soltos próximos à calçada.",
    local: "São Paulo - SP, Pinheiros",
    data: "12/03/2026",
    imagem: "../img/fiacaoExposta.jpg",
    status: "Aberta",
  },
  {
    titulo: "Enchente",
    descricao: "Rua completamente alagada após chuva forte.",
    local: "São Paulo - SP, Vila Mariana",
    data: "10/03/2026",
    imagem: "../img/enchente.jpg",
    status: "Aberta",
  },
  {
    titulo: "Animais abandonados",
    descricao: "Cães abandonados sem alimentação.",
    local: "São Paulo - SP, Lapa",
    data: "08/03/2026",
    imagem: "../img/animalAbandonado.jpeg",
    status: "Aberta",
  },
  {
    titulo: "Construção irregular",
    descricao: "Obra sem autorização em área pública.",
    local: "São Paulo - SP, Butantã",
    data: "05/03/2026",
    imagem: "../img/construcaoIrregular.jpg",
    status: "Aberta",
  },
];

const lista = document.getElementById("lista");
const paginacao = document.getElementById("paginacao");
const contador = document.getElementById("contador");

const porPagina = 6;
let paginaAtual = 1;

function renderizarCards() {
  const inicio = (paginaAtual - 1) * porPagina;
  const fim = inicio + porPagina;

  const dados = denuncias.slice(inicio, fim);

  lista.innerHTML = "";

  dados.forEach((d, index) => {
    lista.innerHTML += `
      <article class="card">
        <img src="${d.imagem}" />
        <div class="info">
          <div class="topo">
            <h3>${d.titulo}</h3>
            <span class="status">${d.status}</span>
          </div>
          <p>${d.descricao}</p>
          <small>📍 ${d.local}</small><br/>
          <small>📅 ${d.data}</small>
          <button class="btn-detalhes" data-index="${index}">Ver Detalhes</button>
        </div>
      </article>
    `;
  });

  document.querySelectorAll(".btn-detalhes").forEach((btn) => {
    btn.addEventListener("click", () => {
window.location.href = "denunciaDetalhada.html";    });
  });
}

function renderizarPaginacao() {
  const totalPaginas = Math.ceil(denuncias.length / porPagina);

  paginacao.innerHTML = "";

  const btnAnterior = document.createElement("button");
  btnAnterior.innerText = "Anterior";
  btnAnterior.disabled = paginaAtual === 1;

  btnAnterior.onclick = () => {
    paginaAtual--;
    atualizar();
  };

  paginacao.appendChild(btnAnterior);

  for (let i = 1; i <= totalPaginas; i++) {
    const btn = document.createElement("button");
    btn.innerText = i;

    if (i === paginaAtual) {
      btn.classList.add("pagina", "ativa");
    } else {
      btn.classList.add("pagina");
    }

    btn.onclick = () => {
      paginaAtual = i;
      atualizar();
    };

    paginacao.appendChild(btn);
  }

  const btnProximo = document.createElement("button");
  btnProximo.innerText = "Próximo";
  btnProximo.disabled = paginaAtual === totalPaginas;

  btnProximo.onclick = () => {
    paginaAtual++;
    atualizar();
  };

  paginacao.appendChild(btnProximo);
}

function atualizarContador() {
  const total = denuncias.length;
  contador.innerText = `${total} denúncias encontradas`;
}

function atualizar() {
  renderizarCards();
  renderizarPaginacao();
  atualizarContador();
}

atualizar();
