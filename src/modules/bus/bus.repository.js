import supabase from "../../config/supabase.js";

export const registrarBus = async (datosBus)=>{
    const {data, error} = await supabase //{data, error} objeto que devuelve supabase
        .from("bus")
        .insert({ // revisar que el nombre y filas coincida
            placa: datosBus.placa,
            nro_chasis: datosBus.nro_chasis,
            clase: datosBus.clase,
            marca: datosBus.marca,
            modelo: datosBus.modelo,
            capacidad: datosBus.capacidad,
            nro_motor: datosBus.nro_motor,
            tipo_motor: datosBus.tipo_motor,
            carroceria: datosBus.carroceria,
            fecha_expedicion: datosBus.fecha_expedicion,
            organismo_expedidor: datosBus.organismo_expedidor,
            id_empresa: datosBus.id_empresa,
            id_propietario: datosBus.id_propietario
        });
        return {data, error};

};
