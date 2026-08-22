import {registrarBus as registrarBusRepository} from "./bus.repository.js";

export const registrarBus = async (datosBus)=>{
    // Aquí se envían los datos del bus que vienen desde el controller al repositorio 
    // primero se comprueban todas las validaciones para pasarlo al repo

    //Reglas del negocio para RF-001. Registrar Bus

    //Validar que los campos obligatorios estén llenos: placa, marca, modelo y clase
    if (!datosBus.placa){
        throw new Error("El número de placa es obligatorio");
    }

    if (!datosBus.marca){
        throw new Error("La marca es obligatoria");
    }

    if(!datosBus.modelo){
        throw new Error("El año del modelo es obligatorio")
    }

    if(!datosBus.clase){
        throw new Error("La clase es obligatoria")
    }

    //Validar que la placa esté compuestar de 3 letras y 3 dígitos (en ese orden)

    //Validar que el año mínimo de la placa sea 1910 y máximo del año actual+1
    
    //Validar que el número de chasis sea de 17 dígitos exactos

    //Fecha de expedición menor o igual a la fecha actual
    
    //Si todas las validaciones pasan:
    const resultado = await registrarBusRepository(datosBus); //llamamos a repository. 
    return resultado;
};