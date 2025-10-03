import * as z from "zod"

export const userIdValidationSchema = z.object({
    id: z
        .string()
        .refine(userId=> !isNaN(parseInt(userId)), {message: "ID inválido"})
        .transform(userId => parseInt(userId))
})

export const userDataValidationSchema = z.object({
    name: z
        .string()
        .transform(str => str.trim())
        .refine(str => str.length > 0, {message: "Nome é obrigatório"})
        .refine(str => /^[A-Za-zÀ-ÿ\s]+$/.test(str), {message: "Nome deve conter apenas letras"}),
    email: z
        .email(),
    password: z
        .string()
        .transform(pass => pass.trim())
        .refine(pass => /^(?=.*[A-Za-z])(?=.*\d)[a-zA-Z0-9]{8,}$/.test(pass), {message: "Senha deve conter pelo menos 8 caracteres alfanuméricos"})
})

export const newPasswordValidationSchema = userDataValidationSchema
    .pick({password: true})
    .extend({
        currentPassword: z.string().min(8, "Senha atual é obrigatória")
    })

export const newDataValidationSchema = userDataValidationSchema.omit({password: true}).partial()

export type CreateUserDTO = z.infer<typeof userDataValidationSchema>
export type UpdateUserDTO = z.infer<typeof newDataValidationSchema>
export type ChangePasswordDTO = z.infer<typeof newPasswordValidationSchema>