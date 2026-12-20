const $ = (id) => document.getElementById(id);
const form = $("product-form"), nameIn = $("prod-name"), priceIn = $("prod-price"), qtyIn = $("prod-qty");
const btnAdd = $("btn-add"), statusMsg = $("status-msg"), tbody = $("cart-body"), totalEl = $("total");
const btnUndo = $("btn-undo"), btnReset = $("btn-reset");
const confirmBar = $("confirm-bar"), confirmText = $("confirm-text");

let items = [], lastDeleted = null, pendingIndex = null;
const money = (n) => `S/ ${n.toFixed(2)}`;
const say = (t) => { statusMsg.textContent = t; };

const syncAddButton = () => {
  const ok = nameIn.value.trim().length > 0 && Number(priceIn.value) > 0 && Number(qtyIn.value) >= 1;
  btnAdd.disabled = !ok;
};

const render = () => {
  tbody.innerHTML = items.map((it, i) => `
    <tr>
      <td>${it.name}</td>
      <td>${money(it.price)}</td>
      <td>${it.qty}</td>
      <td>${money(it.price * it.qty)}</td>
      <td><button type="button" class="btn btn-danger" data-del="${i}">Eliminar</button></td>
    </tr>
  `).join("");
  const sum = items.reduce((acc, it) => acc + it.price * it.qty, 0);
  totalEl.textContent = `Total: ${money(sum)}`;
  btnUndo.disabled = !lastDeleted;
  syncAddButton();
};

[nameIn, priceIn, qtyIn].forEach((el) => el.addEventListener("input", syncAddButton));

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = nameIn.value.trim(), price = Number(priceIn.value), qty = Number(qtyIn.value);
  if (!name || price <= 0 || qty < 1) return say("Completa nombre, precio y cantidad válidos.");
  items.push({ name, price, qty });
  nameIn.value = ""; qtyIn.value = "1";
  render();
  say(`Agregado: ${name} (${qty}).`);
});

tbody.addEventListener("click", (e) => {
  const idx = e.target.dataset.del;
  if (idx === undefined) return;
  pendingIndex = Number(idx);
  confirmText.textContent = `¿Eliminar "${items[pendingIndex].name}"?`;
  confirmBar.hidden = false;
});

$("btn-confirm-delete").addEventListener("click", () => {
  if (pendingIndex === null) return;
  const [removed] = items.splice(pendingIndex, 1);
  lastDeleted = { item: removed, index: pendingIndex };
  pendingIndex = null;
  confirmBar.hidden = true;
  render();
  say(`Eliminado: ${removed.name}.`);
});

$("btn-cancel-delete").addEventListener("click", () => {
  pendingIndex = null;
  confirmBar.hidden = true;
  say("Eliminación cancelada.");
});

btnUndo.addEventListener("click", () => {
  if (!lastDeleted) return;
  items.splice(lastDeleted.index, 0, lastDeleted.item);
  const name = lastDeleted.item.name;
  lastDeleted = null;
  render();
  say(`Restaurado: ${name}.`);
});

btnReset.addEventListener("click", () => {
  items = []; lastDeleted = null; pendingIndex = null;
  confirmBar.hidden = true;
  nameIn.value = ""; priceIn.value = "10.00"; qtyIn.value = "1";
  render();
  say("Listo para operar.");
});

render();