const imagens = document.querySelectorAll(".carrossel-imagens img");
let index = 0;

document.querySelector(".next").onclick = () => {
  imagens[index].classList.remove("ativo");
  index = (index + 1) % imagens.length;
  imagens[index].classList.add("ativo");
};

document.querySelector(".prev").onclick = () => {
  imagens[index].classList.remove("ativo");
  index = (index - 1 + imagens.length) % imagens.length;
  imagens[index].classList.add("ativo");
};