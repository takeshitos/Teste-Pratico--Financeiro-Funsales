export default class ListaController {
  constructor(model, view) {
    this.model = model;
    this.view = view;

    this.view.bindSubmit(this.handleAdicionarItem.bind(this));
  }

  handleAdicionarItem() {
    const texto = this.view.obterTextoInput();

    if (!texto) return;

    const novoItem = this.model.adicionarItem(texto);

    this.view.renderizarItem(novoItem);
    this.view.limparInput();
  }
}