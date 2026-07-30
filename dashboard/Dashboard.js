import app from "../js/firebase.js";
import { db } from "../js/firebase.js";


import {
    getAuth,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";


import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";


const auth = getAuth(app);



onAuthStateChanged(auth, async (usuario) => {


    if(usuario){


        const referencia = doc(db, "usuarios", usuario.uid);


        const dados = await getDoc(referencia);



        if(dados.exists()){


            const perfil = dados.data();


            document.querySelector("#nome").innerHTML = perfil.nome;

            document.querySelector("#email").innerHTML = perfil.email;

            document.querySelector("#foto").src = perfil.foto;



            console.log(perfil);


        }


    }else{

        window.location.href="../login/Login.html";

    }


});