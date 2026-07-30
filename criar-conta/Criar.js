import app from "../js/firebase.js";
import { db } from "../js/firebase.js";


import { 
    getAuth,
    GoogleAuthProvider,
    GithubAuthProvider,
    signInWithPopup 
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";


import {
    doc,
    setDoc
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";



const auth = getAuth(app);


// provedores
const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();



// função que salva no banco
async function salvarUsuario(usuario, tipoLogin) {

    await setDoc(doc(db, "usuarios", usuario.uid), {

        nome: usuario.displayName,
        email: usuario.email,
        foto: usuario.photoURL,
        login: tipoLogin,
        projetos: []

    });

}



// GOOGLE

document.querySelector(".google").addEventListener("click", () => {


    signInWithPopup(auth, googleProvider)

    .then(async (result) => {


        const usuario = result.user;


        await salvarUsuario(usuario, "Google");


        console.log(usuario);


        window.location.href = "../dashboard/Dashboard.html";

    })


    .catch((erro) => {

        console.log(erro);

    });


});




// GITHUB

document.querySelector(".github").addEventListener("click", () => {


    signInWithPopup(auth, githubProvider)

    .then(async (result) => {


        const usuario = result.user;


        await salvarUsuario(usuario, "Github");


        console.log(usuario);


        window.location.href = "../dashboard/Dashboard.html";

    })


    .catch((erro) => {

        console.log(erro);

    });


});