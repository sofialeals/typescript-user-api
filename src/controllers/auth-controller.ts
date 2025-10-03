import type {Request,Response,NextFunction} from "express"

import {AuthService} from "../services/auth-service.js"
import type {CredentialsLoginDTO} from "../schemas/auth-schema.js"
import {credentialsValidationSchema} from "../schemas/auth-schema.js"

export class AuthController{
    private authService = new AuthService()

    login = async (request: Request, response: Response, next: NextFunction) => {
        try{
            const validatedCredentials = credentialsValidationSchema.parse(request.body)
            const loginData = await this.authService.login(validatedCredentials as CredentialsLoginDTO)
            response.json(loginData)
        }catch(error){
            next(error)
        }
    }
}