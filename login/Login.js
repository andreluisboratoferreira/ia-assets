console.log("Login carregou");

import app from "../js/firebase.js";
import { db } from "../js/firebase.js";

import {
  getAuth,
  GoogleAuthProvider,
  GithubAuthProvider,
  signInWithPopup,
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";

import {
  doc,
  getDoc,
  setDoc,
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();

// Criar ou verificar usuário no Firestore
async function verificarUsuario(usuario, tipoLogin) {
  const referencia = doc(db, "usuarios", usuario.uid);

  const dados = await getDoc(referencia);

  if (dados.exists()) {
    console.log("Usuário já existe no banco");

    window.location.href = "../planos/Planos.html";
  } else {
    console.log("Criando usuário novo...");

    await setDoc(referencia, {
      nome: usuario.displayName,

      email: usuario.email,

      foto: usuario.photoURL,

      login: tipoLogin,

      plano: "gratuito",

      projetos: [],
    });

    console.log("Usuário salvo no Firestore");

    window.location.href = "../planos/Planos.html";
  }
}

// LOGIN GOOGLE

document.querySelector(".google").addEventListener("click", () => {
  signInWithPopup(auth, googleProvider)
    .then((result) => {
      const usuario = result.user;

      console.log("Usuário Google:", usuario);

      verificarUsuario(usuario, "Google");
    })

    .catch((erro) => {
      console.log("Erro Google:", erro);
    });
});

// LOGIN GITHUB

document.querySelector(".github").addEventListener("click", () => {
  signInWithPopup(auth, githubProvider)
    .then((result) => {
      const usuario = result.user;

      console.log("Usuário Github:", usuario);

      verificarUsuario(usuario, "Github");
    })

    .catch((erro) => {
      console.log("Erro Github:", erro);
    });
});
