import { Router  } from "express";
import { obtenerCorredores, obtenerCorredoresPorId, registrarCorredor} from "../controllers/eventodeportivo.controller.js";

const eventoDeportivoRouter = Router()

//definición de rutas Hijas
eventoDeportivoRouter.get('/', obtenerCorredores)
eventoDeportivoRouter.get('/:id', obtenerCorredoresPorId)
eventoDeportivoRouter.post('/', registrarCorredor)

export default eventoDeportivoRouter