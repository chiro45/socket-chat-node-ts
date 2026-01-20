const miFormulario = document.querySelector("form");

const url = window.location.hostname.includes("localhost")
  ? "http://localhost:3001/api/auth/"
  : "https://restserver-curso-fher.herokuapp.com/api/auth/";

miFormulario.addEventListener("submit", (ev) => {
  ev.preventDefault();
  const formData = {};

  for (const el of miFormulario.elements) {
    if (el.name.length > 0) formData[el.name] = el.value;
  }
  console.log(JSON.stringify(formData))

  fetch(`${url}login`, {
    method: "POST",
    body: JSON.stringify(formData),
    headers: { "Content-Type": "application/json" },
  })
    .then((resp) => resp.json())
    .then(({ msg, token }) => {
      if (msg) {
        return console.error(msg);
      }

      localStorage.setItem("token", token);
      window.location = "chat.html";
    })
    .catch((err) => {
      console.log(err);
    });
});

function onSignIn(response) {
  fetch(`${url}google`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id_token: response.credential,
    }),
  })
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      localStorage.setItem("email", data.user.email);
      localStorage.setItem("token", data.token);
      window.location = "chat.html";
    })
    .catch((err) => console.log(err));
}

const button = document.getElementById("google-sing-out");

button.onclick = () => {
  console.log(google.accounts.id);
  google.accounts.id.disableAutoSelect();
  google.accounts.id.revoke(localStorage.getItem("email"), (_done) => {
    localStorage.clear();
    location.reload();
  });
};
