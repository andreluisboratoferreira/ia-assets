from flask import Flask, jsonify
from flask_cors import CORS
import stripe


app = Flask(__name__)

CORS(app)


stripe.api_key = "SUA_CHAVE_SECRETA"



@app.route("/criar-checkout")
def criar_checkout():

    checkout = stripe.checkout.Session.create(

        ui_mode="embedded",

        mode="subscription",

        line_items=[
            {
                "price": "price_1Tz0SJCFW6FDP4tnMA4Bwrca",
                "quantity": 1
            }
        ],

        return_url="http://localhost:5500/sucesso.html"

    )


    return jsonify({
        "clientSecret": checkout.client_secret
    })



if __name__ == "__main__":
    app.run(port=5000, debug=True)