const estadoBox = document.querySelector("#select-estado");
const cidadeBox = document.querySelector("#select-cidade");

const estadoDisplay = estadoBox.querySelector(".select-display");
const cidadeDisplay = cidadeBox.querySelector(".select-display");

const estadoList = estadoBox.querySelector(".select-list");
const cidadeList = cidadeBox.querySelector(".select-list");

let estadoSelecionado = null;

estadoDisplay.addEventListener("click", () => {
  estadoBox.classList.toggle("ativo");
  cidadeBox.classList.remove("ativo");
});

cidadeDisplay.addEventListener("click", () => {
  cidadeBox.classList.toggle("ativo");
  estadoBox.classList.remove("ativo");
});

document.addEventListener("click", (e) => {
  if (!estadoBox.contains(e.target)) estadoBox.classList.remove("ativo");
  if (!cidadeBox.contains(e.target)) cidadeBox.classList.remove("ativo");
});

fetch("https://servicodados.ibge.gov.br/api/v1/localidades/estados")
  .then((res) => res.json())
  .then((data) => {
    data.sort((a, b) => a.nome.localeCompare(b.nome));

    data.forEach((estado) => {
      const item = document.createElement("div");
      item.classList.add("select-item");
      item.textContent = estado.nome;

      item.addEventListener("click", () => {
        estadoDisplay.textContent = estado.nome;
        estadoSelecionado = estado.id;
        estadoBox.classList.remove("ativo");
        carregarCidades(estado.id);
      });

      estadoList.appendChild(item);
    });
  });

function carregarCidades(id) {
  cidadeList.innerHTML = "";
  cidadeDisplay.textContent = "Cidade";

  fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${id}/municipios`)
    .then((res) => res.json())
    .then((cidades) => {
      cidades.forEach((cidade) => {
        const item = document.createElement("div");
        item.classList.add("select-item");
        item.textContent = cidade.nome;

        item.addEventListener("click", () => {
          cidadeDisplay.textContent = cidade.nome;
          cidadeBox.classList.remove("ativo");
        });

        cidadeList.appendChild(item);
      });
    });
}

class MobileNavbar {
  constructor() {
    this.mobileMenu = document.querySelector(".mobile-menu");
    this.menu = document.querySelector(".menu");
    this.links = document.querySelectorAll(".menu li");

    this.activeClass = "active";

    this.handleClick = this.handleClick.bind(this);
    this.handleOutsideClick = this.handleOutsideClick.bind(this);
  }

  handleClick() {
    this.menu.classList.toggle(this.activeClass);
    this.mobileMenu.classList.toggle(this.activeClass);
  }

  handleOutsideClick(event) {
    if (
      !this.menu.contains(event.target) &&
      !this.mobileMenu.contains(event.target)
    ) {
      this.menu.classList.remove(this.activeClass);
      this.mobileMenu.classList.remove(this.activeClass);
    }
  }

  addClickEvents() {
    this.mobileMenu.addEventListener("click", this.handleClick);
    document.addEventListener("click", this.handleOutsideClick);

    this.links.forEach((link) => {
      link.addEventListener("click", () => {
        this.menu.classList.remove(this.activeClass);
        this.mobileMenu.classList.remove(this.activeClass);
      });
    });
  }

  init() {
    if (this.mobileMenu) {
      this.addClickEvents();
    }
  }
}

const mobileNavbar = new MobileNavbar();
mobileNavbar.init();