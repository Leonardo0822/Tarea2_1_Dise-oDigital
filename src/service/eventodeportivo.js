import EventoDeportivo from '../data/eventodeportivo.json' with { type: 'json' };

export default class EventoDeportivoService {

    static getAll = async ({edad, nombre, categoria}) => {
        if(edad || nombre || categoria){
            return EventoDeportivo.filter((evento) => {
                if(edad && evento.edad !== edad) return false
                if(nombre && evento.nombre.toLowerCase() !== nombre.toLowerCase()) return false
                if(categoria && evento.categoria.toLowerCase() !== categoria.toLowerCase()) return false
                return true
            })
        }
        return EventoDeportivo;

    }

    static find = async (id) => {
        return EventoDeportivo.find((evento) => {
            return evento.id === id
        })
    }

    static create = async (evento) => {
        const id = Number(EventoDeportivo.length) + 1
        const newEvento = { id,...evento }
        EventoDeportivo.push(newEvento)

        return newEvento
    }
}