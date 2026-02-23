import ListaModel from "./model/ListaModel.js";
import ListaView from "./view/ListaView.js";
import ListaController from "./controller/ListaController.js";

document.addEventListener("DOMContentLoaded", () => {
  const model = new ListaModel();
  const view = new ListaView();
  new ListaController(model, view);
});