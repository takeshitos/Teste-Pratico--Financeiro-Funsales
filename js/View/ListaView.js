export default class ListaView {
  constructor() {
    this.form = document.getElementById("form");
    this.input = document.getElementById("inputTexto");
    this.lista = document.getElementById("lista");
  }

  obterTextoInput() {
    return this.input.value.trim();
  }

  limparInput() {
    this.input.value = "";
    this.input.focus();
  }

  renderizarItem(item) {
    const li = document.createElement("li");
    li.textContent = item.texto;
    li.dataset.id = item.id;

    this.lista.appendChild(li);
  }

  bindSubmit(handler) {
    this.form.addEventListener("submit", event => {
      event.preventDefault();
      handler();
    });
  }
}