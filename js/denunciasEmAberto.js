const botoes = document.querySelectorAll(".pagina");

botoes[0].classList.add("ativa");

botoes.forEach((botao) => {
  botao.addEventListener("click", () => {
    botoes.forEach((b) => b.classList.remove("ativa"));
    botao.classList.add("ativa");
  });
});
