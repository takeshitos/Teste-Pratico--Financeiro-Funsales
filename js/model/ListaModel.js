export default class ListaModel {
  constructor() {
    this.itens = [];
  }

  adicionarItem(texto) {
    const item = {
      id: Date.now(),
      texto
    };

    this.itens.push(item);
    return item;
  }

  obterItens() {
    return [...this.itens];
  }
}