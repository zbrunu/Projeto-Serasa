const estadoSelect = document.getElementById("estado");
const cidadeSelect = document.getElementById("cidade");

fetch("https://servicodados.ibge.gov.br/api/v1/localidades/estados")
  .then(res => res.json())
  .then(data => {
    data.sort((a,b) => a.nome.localeCompare(b.nome));
    data.forEach(estado => {
      const option = document.createElement("option");
      option.value = estado.id;
      option.textContent = estado.nome;
      estadoSelect.appendChild(option);
    });
  });

estadoSelect.addEventListener("change", () => {
  const estadoId = estadoSelect.value;
  cidadeSelect.innerHTML = '<option value="">--Selecione uma cidade--</option>';

  if (!estadoId) return;

  fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${estadoId}/municipios`)
    .then(res => res.json())
    .then(cidades => {
      cidades.forEach(cidade => {
        const option = document.createElement("option");
        option.value = cidade.id;
        option.textContent = cidade.nome;
        cidadeSelect.appendChild(option);
      });
    });
});