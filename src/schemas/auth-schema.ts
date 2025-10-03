import * as z from "zod"

import {userDataValidationSchema} from "../schemas/user-schemas.js"

export const credentialsValidationSchema = userDataValidationSchema
    .omit({name: true})
export type CredentialsLoginDTO = z.infer<typeof credentialsValidationSchema>