function loadComponent(id, file, callback) {
  fetch(file)
    .then(res => res.text())
    .then(data => {
      document.getElementById(id).innerHTML = data;
      if (callback) callback();
    });
}

function loadCSS(href) {
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = href;
  document.head.appendChild(link);
}

loadCSS("../componentes/nav/nav.css");
loadComponent("nav", "../componentes/nav/nav.html", () => {
  const script = document.createElement("script");
  script.src = "../componentes/nav.js";
  document.body.appendChild(script);
});

loadCSS("../componentes/footer/footer.css");
loadComponent("footer", "../componentes/footer/footer.html");