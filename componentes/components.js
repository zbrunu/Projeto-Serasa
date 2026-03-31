function loadComponent(id, file, callback) {
  fetch(file)
    .then(res => res.text())
    .then(data => {
      document.getElementById(id).innerHTML = data;
      if (callback) callback();
    });
}

loadComponent("nav", "../componentes/nav.html", () => {
  const script = document.createElement("script");
  script.src = "../js/nav.js";
  document.body.appendChild(script);
});