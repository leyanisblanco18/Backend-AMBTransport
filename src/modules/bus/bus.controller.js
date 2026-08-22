import {registrarBus as registrarBusService} from "./bus.service.js";

export const registrarBus = async (req, res) =>{
    try{
        const datosBus = req.body;
        console.log(datosBus); // de prueba -borrar después

        const resultado = await registrarBusService(datosBus);

        return res.status(201).json({
            mensaje: "Bus registrado correctamente"
        });

    } catch(error){
        return res.status(400).json({
            mensaje: error.message 
        })
    }

}
