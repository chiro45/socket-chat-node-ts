const url = window.location.hostname.includes("localhost")
  ? "http://localhost:3001/api/auth/"
  : "https://restserver-curso-fher.herokuapp.com/api/auth/";

let usuario = null;
let socket = null;

// Referencias HTML
const txtUid = document.querySelector("#txtUid");
const txtMessage = document.querySelector("#txtMensaje");
const ulUsers = document.querySelector("#ulUsuarios");
const ulMessages = document.querySelector("#ulMensajes");
const btnLogout = document.querySelector("#btnSalir");

// Validar el token del localstorage
const validarJWT = async () => {
  const token = localStorage.getItem("token") || "";

  if (token.length <= 10) {
    window.location = "index.html";
    throw new Error("No hay token en el servidor");
  }

  const resp = await fetch(url, {
    headers: { "x-token": token },
  });

  const { usuario: userDB, token: tokenDB } = await resp.json();
  localStorage.setItem("token", tokenDB);
  usuario = userDB;
  document.title = usuario.name;

  await conectarSocket();
};

const conectarSocket = async () => {
  socket = io({
    extraHeaders: {
      "x-token": localStorage.getItem("token"),
    },
  });

  socket.on("connect", () => {
    console.log("Sockets online");
  });

  socket.on("disconnect", () => {
    console.log("Sockets offline");
  });
  socket.on("active-users", drawUsers);

  socket.on("receive-messages", drawMessages);

  socket.on("private-message", drawPrivateMessage);
};

const drawUsers = (usuarios = []) => {
  let usersHtml = "";
  usuarios.forEach(({ name, uid }) => {
    usersHtml += `
            <li>
                <p>
                    <h5 class="text-success"> ${name} </h5>
                    <span class="fs-6 text-muted">${uid}</span>
                </p>
            </li>
        `;
  });

  ulUsers.innerHTML = usersHtml;
};

const drawPrivateMessage = (payload) => {
  const { de, message } = payload;
  const privateMessageHTML = `
            <li>
                <p>
                    <span class="text-danger">Private message from ${de}: </span>
                    <span>${message}</span>
                </p>
            </li>
        `;
  ulMessages.innerHTML += privateMessageHTML;
};

const drawMessages = (messages = []) => {
  let mensajesHTML = "";
  messages.forEach(({ name, message }) => {
    mensajesHTML += `
            <li>
                <p>
                    <span class="text-primary">${name}: </span>
                    <span>${message}</span>
                </p>
            </li>
        `;
  });

  ulMessages.innerHTML = mensajesHTML;
};

txtMessage.addEventListener("keyup", ({ keyCode }) => {
  const message = txtMessage.value;
  const uid = txtUid.value;

  if (keyCode !== 13) {
    return;
  }
  if (message.length === 0) {
    return;
  }

  socket.emit("send-message", { message, uid });

  txtMessage.value = "";
});

btnLogout.addEventListener("click", () => {
  const email = localStorage.getItem("email");
  if (email) {
    google.accounts.id.disableAutoSelect();
    google.accounts.id.revoke(email, () => {
      localStorage.clear();
      window.location = "index.html";
    });
  } else {
    // Manual login
    localStorage.clear();
    window.location = "index.html";
  }
});

const main = async () => {
  // Validar JWT
  await validarJWT();
};

main();
