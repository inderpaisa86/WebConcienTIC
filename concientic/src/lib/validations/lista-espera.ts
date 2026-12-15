import { z } from "zod";

/**
 * Formulario de vista previa (listas de espera y "Escríbenos"). Valida en el cliente;
 * todavía no existe un destino conectado, así que nunca se envía ni se guarda.
 */
export const listaEsperaSchema = z.object({
  nombre: z
    .string()
    .trim()
    .min(2, "Escribe tu nombre (mínimo 2 caracteres).")
    .max(100, "El nombre es demasiado largo."),
  correo: z
    .string()
    .trim()
    .toLowerCase()
    .email("Revisa el correo electrónico.")
    .max(160, "El correo es demasiado largo."),
  rol: z.string().trim().max(80, "El rol es demasiado largo.").optional(),
  organizacion: z
    .string()
    .trim()
    .max(120, "El nombre de la organización es demasiado largo.")
    .optional(),
  mensaje: z.string().trim().max(1000, "El mensaje es demasiado largo.").optional(),
  autoriza: z.literal(true, {
    message: "Necesitamos tu autorización de tratamiento de datos.",
  }),
});

export type ListaEsperaInput = z.infer<typeof listaEsperaSchema>;
