import z from 'zod'

export const eventoDeportivoSchema = z.object({
  nombre: z.string('El nombre es requerido'),
  edad: z.number('La edad es requerida').min(18),
  categoria: z.enum(['libre', 'master', 'veterano']),
  tiempoObjetivoMinutos: z.number('El tiempo objetivo es requerido').min(1),
});

export const validateEventoDeportivoSchema = (evento) => {
  return eventoDeportivoSchema.safeParse(evento);
}

