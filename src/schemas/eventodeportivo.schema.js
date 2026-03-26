import z from 'zod'

export const eventoDeportivoSchema = z.object({
  /*id: z.string().refine(async (id) => {
    const exists = await checkIdInDatabase(id);
    return !exists; // Si existe, la validación falla
  }, {
    message: "Este ID ya está en uso"
  }),*/
  nombre: z.string('El nombre es requerido'),
  edad: z.number('La edad es requerida').min(18),
  categoria: z.enum(['libre', 'master', 'veterano']),
  tiempoObjetivoMinutos: z.number('El tiempo objetivo es requerido').min(1),
});

export const validateEventoDeportivoSchema = (evento) => {
  return eventoDeportivoSchema.safeParse(evento);
}

