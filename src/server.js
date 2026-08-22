//encender el servidor.
import "dotenv/config";
import app from "./app.js";
const PORT = process.env.PORT; //
app.listen(PORT, () =>{ //Para app.listen: primer parámetro=puerto. Segundo parámetro= callback (avisa que el servicio está listo)
    console.log("Servidor iniciado correctamente", PORT);
})