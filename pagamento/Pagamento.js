const stripe = Stripe("SUA_CHAVE_PUBLICA");



async function iniciarPagamento(){


    const resposta = await fetch(
        "http://127.0.0.1:5000/criar-checkout"
    );


    const dados = await resposta.json();



    const checkout = await stripe.initEmbeddedCheckout({

        clientSecret: dados.clientSecret

    });



    checkout.mount("#checkout");


}



iniciarPagamento();