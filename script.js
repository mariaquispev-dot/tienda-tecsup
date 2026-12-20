const inicial = [
  { id: 1, nombre: "Polo TECSUP", precio: 25, cantidad: 2 },
  { id: 2, nombre: "Taza TECSUP", precio: 18, cantidad: 1 }
];

let items = structuredClone ? structuredClone(inicial) : JSON.parse(JSON.stringify(inicial));
let borrado = null;
let idPendiente = null;

const $ = (id) => document.getElementById(id);
const form = $("product-form"), nombre = $("prod-name"), precio = $("prod-price"), qty = $("prod-qty");
const btnAdd = $("btn-add"), btnUndo = $("btn-undo"), btnReset = $("btn-reset");
const cuerpo = $("cart-body"), totalEl = $("total"), estado = $("estado");
const barra = $("confirm-bar"), textoConfirm = $("confirm-text");

const avisar = (msg) => { estado.textContent = msg; };

function validar() {
  const ok = nombre.value.trim() !== "" && Number(precio.value) > 0 && Number(qty.value) >= 1;
  btnAdd.disabled = !ok;
}

function render() {
  cuerpo.innerHTML = items.length ? "" : <tr><td colspan="5">Carrito vacío.</td></tr>;
  let total = 0;

  for (const p of items) {
    const sub = p.precio * p.cantidad;
    total += sub;
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${p.nombre}</td>
      <td>S/ ${p.precio.toFixed(2)}</td>
      <td>${p.cantidad}</td>
      <td>S/ ${sub.toFixed(2)}</td>
      <td><button type="button" class="danger" onclick="pedirBorrar(${p.id})">Eliminar</button></td>
    `;
    cuerpo.appendChild(tr);
  }

  totalEl.textContent = Total: S/ ${total.toFixed(2)};
  btnUndo.disabled = !borrado;
  validar();
}

window.pedirBorrar = (id) => {
  const prod = items.find((x) => x.id === id);
  if (!prod) return;
  idPendiente = id;
  textoConfirm.textContent = ¿Eliminar "${prod.nombre}"?;
  barra.hidden = false;
  $("btn-cancel-delete").focus();
};

$("btn-confirm-delete").onclick = () => {
  const i = items.findIndex((x) => x.id === idPendiente);
  if (i !== -1) {
    borrado = { item: items[i], i };
    items.splice(i, 1);
    avisar(Se eliminó "${borrado.item.nombre}". Puedes deshacer.);
  }
  idPendiente = null;
  barra.hidden = true;
  render();
};

$("btn-cancel-delete").onclick = () => {
  idPendiente = null;
  barra.hidden = true;
  avisar("Eliminación cancelada.");
};

btnUndo.onclick = () => {
  if (!borrado) return;
  items.splice(borrado.i, 0, borrado.item);
  avisar(Se restauró "${borrado.item.nombre}".);
  borrado = null;
  render();
};

btnReset.onclick = () => {
  items = JSON.parse(JSON.stringify(inicial));
  borrado = null;
  barra.hidden = true;
  avisar("Carrito restablecido.");
  render();
};

form.onsubmit = (e) => {
  e.preventDefault();
  if (btnAdd.disabled) return;
  items.push({ id: Date.now(), nombre: nombre.value.trim(), precio: Number(precio.value), cantidad: Number(qty.value) });
  nombre.value = "";
  avisar("Producto agregado.");
  render();
  nombre.focus();
};

[nombre, precio, qty].forEach((el) => el.addEventListener("input", validar));
render();