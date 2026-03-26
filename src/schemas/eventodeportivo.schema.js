import z from 'zod'

export const eventoDeportivoSchema = z.object({
  nombre: z.string('El nombre es requerido'),
  edad: z.number('La edad es requerida').min(18, 'La edad mínima es de 18 años').max(100, 'La edad máxima es de 100 años'),
  categoria: z.enum(['libre', 'master', 'veterano'], 'La categoría debe ser libre, master o veterano'),
  tiempoObjetivoMinutos: z.number('El tiempo objetivo es requerido').min(1),
});

export const validateEventoDeportivoSchema = (evento) => {
  return eventoDeportivoSchema.safeParse(evento);
}

