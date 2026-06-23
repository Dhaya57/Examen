const express = require("express");
const twilio = require("twilio");
const app = express();

app.use(express.json());

const accountSid = "TU_ACCOUNT_SID";
const authToken = "TU_AUTH_TOKEN";
const client = new twilio(accountSid, authToken);

app.post("/enviar-sms", async (req, res) => {
    const { nombre, numero, mensaje } = req.body;

    try {
        await client.messages.create({
            body: `Nuevo mensaje de ${nombre} (${numeroo}): ${mensaje}`,
            from: "+1234567890", // número de Twilio
            to: "+50577046921" 
        });
        res.sendStatus(200);
    } catch (error) {
        console.error(error);
        res.sendStatus(500);
    }
});

app.listen(3000, () => console.log("Servidor corriendo en http://localhost:3000"));