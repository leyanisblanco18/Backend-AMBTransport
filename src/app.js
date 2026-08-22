// configuración de la aplicación. Registro de rutas
import express from "express"; // import NombreLocal from "NombreDeDondeViene". Aquí se está importando una función
import busRoutes from "./modules/bus/bus.routes.js";

const app = express(); //app es un OBJETO que contiene el resultado de ejecutar express. funcion() significa ejecutar esa funcion

// Módulo de bus
app.use(express.json()); // cada que llegue una request en JSON convertilo en un objeto de JS
app.use("/api", busRoutes); // para conectar las rutas dentro de la feature bus a la aplicación



export default app; // exportar app para el uso en otros archivos. Default porque es la exportación principal

