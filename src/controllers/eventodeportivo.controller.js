import EventoDeportivoService from "../service/eventodeportivo.js";
import { validateEventoDeportivoSchema } from "../schemas/eventodeportivo.schema.js";

export const obtenerCorredores = async (req, res) => {
    
    const {query} = req

    const dataFilter = {}
    if (query.edad) dataFilter.edad = query.edad
    if (query.nombre) dataFilter.nombre = query.nombre
    if (query.categoria) dataFilter.categoria = query.categoria

    try {
        const eventos = await EventoDeportivoService.getAll(dataFilter)
        res.json({
            message: 'Obtener todos los eventos deportivos',
            data: eventos
        })
    } catch (e) {
        return res.status(500).json({
            message: 'Error al consultar la base de datos: ' + e.message,
            data: null
        })
    }
}

export const obtenerCorredoresPorId = async (req, res) => {

    const { id } = req.params

    try {
        const evento = await EventoDeportivoService.find(Number(id))
        if (!evento) {
            res.status(404).json({
                message: 'evento deportivo no encontrado',
                data: null
            })
        }
        res.json({
            message: 'Obtener un evento deportivo por su id',
            data: evento
        })
    } catch (e) {
        return res.status(500).json({
            message: 'Error al consultar la base de datos: ' + e.message,
            data: null
        })
    }
}

export const registrarCorredor = async (req, res) => {
    const body = req.body;

    const { success, data, error } = validateEventoDeportivoSchema(body);

    if (!success) {
        return res.status(400).json({
            status: 'error',
            message: 'Verifique los datos enviados',
            errors: error.issues 
        });
    }

    try {    
        
        const newCorredor = await EventoDeportivoService.create(data);

        return res.status(201).json({
            status: 'success',
            message: 'Corredor registrado exitosamente',
            data: newCorredor
        });

    } catch (e) {
        return res.status(500).json({
            status: 'error',
            message: 'Error al procesar el registro: ' + e.message,
            data: null
        });
    }
};