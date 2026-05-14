const API = "http://localhost:3000";

/* ---------------- LOGIN ---------------- */
async function login() {
  const user = document.getElementById("user").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!user || !password) {
    showError("Preencha todos os campos!");
    return;
  }

  const res = await fetch(`${API}/users`);
  const users = await res.json();

  const found = users.find(u => u.user === user && u.password === password);

  if (found) {
    document.getElementById("authContainer").classList.add("hidden");
    document.getElementById("appPage").classList.remove("hidden");

    document.getElementById("logo").style.display = "none";

    clearLoginFields();
  } else {
    showError("Login inválido");
  }
}

/* ---------------- REGISTER ---------------- */
async function register() {
  const user = document.getElementById("newUser").value.trim();
  const password = document.getElementById("newPassword").value.trim();

  if (!user || !password) {
    showError("Preencha todos os campos!");
    return;
  }

  const res = await fetch(`${API}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user, password })
  });

  const data = await res.json();
  showSuccess(data.message);

  clearRegisterFields();
}

/* ---------------- CREATE ORDER ---------------- */
async function createOrder() {
  const piece = document.getElementById("piece").value.trim();
  const quantity = Number(document.getElementById("quantity").value);

  if (!piece || !quantity) {
    showError("Preencha todos os campos!");
    return;
  }

  if (quantity <= 0) {
    showError("A quantidade precisa ser maior que 0!");
    return;
  }

  await fetch(`${API}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ piece, quantity })
  });

  clearOrderFields();

  showSuccess("Pedido criado com sucesso!");
}

/* ---------------- MODAL PEDIDOS ---------------- */
async function openOrders() {
  document.getElementById("ordersModal").classList.remove("hidden");

  const res = await fetch(`${API}/orders`);
  const orders = await res.json();

  const list = document.getElementById("orders");
  list.innerHTML = "";

  orders.forEach(o => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${o.piece} - ${o.quantity}
      <button onclick="deleteOrder(${o.id})">Remover</button>
    `;

    list.appendChild(li);
  });
}

function closeOrders() {
  document.getElementById("ordersModal").classList.add("hidden");
}

/* ---------------- DELETE ---------------- */
async function deleteOrder(id) {
  await fetch(`${API}/orders/${id}`, {
    method: "DELETE"
  });

  openOrders();
}

/* ---------------- NAV ---------------- */
function showRegister() {
  document.getElementById("loginPage").classList.add("hidden");
  document.getElementById("registerPage").classList.remove("hidden");

  clearLoginFields();
}

function showLogin() {
  document.getElementById("registerPage").classList.add("hidden");
  document.getElementById("loginPage").classList.remove("hidden");

  clearRegisterFields();
}

function backToLogin() {
  document.getElementById("appPage").classList.add("hidden");
  document.getElementById("authContainer").classList.remove("hidden");

  document.getElementById("loginPage").classList.remove("hidden");
  document.getElementById("registerPage").classList.add("hidden");

  document.getElementById("logo").style.display = "flex";

  clearOrderFields();
}

/* ---------------- ERROR MODAL ---------------- */
function showError(message) {
  document.getElementById("errorText").innerText = message;
  document.getElementById("errorModal").classList.remove("hidden");
}

function closeError() {
  document.getElementById("errorModal").classList.add("hidden");
}

/* ---------------- CLEAN FIELDS ---------------- */
function clearLoginFields() {
  document.getElementById("user").value = "";
  document.getElementById("password").value = "";
  document.getElementById("error").innerText = "";
}

function clearRegisterFields() {
  document.getElementById("newUser").value = "";
  document.getElementById("newPassword").value = "";
  document.getElementById("registerMsg").innerText = "";
}

function clearOrderFields() {
  document.getElementById("piece").value = "";
  document.getElementById("quantity").value = "";
}

function showSuccess(message) {
  document.getElementById("successText").innerText = message;
  document.getElementById("successModal").classList.remove("hidden");
}

function closeSuccess() {
  document.getElementById("successModal").classList.add("hidden");
}