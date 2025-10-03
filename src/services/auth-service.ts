import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"

import type {CredentialsLoginDTO} from "../schemas/auth-schema.js"
import {AppDataSource} from "../shared/config/data-source.js"
import {User} from "../shared/models/User.js"
import {HttpError} from "../shared/errors/HttpError.js"
import {getVariable} from "../shared/utils/env-util.js"

export class AuthService {
    private userRepository = AppDataSource.getRepository(User)

    async login (credentials: CredentialsLoginDTO){
        const emailOwner = await this.userRepository.findOne({where: {email: credentials.email}})
        if(!emailOwner) throw new HttpError("Email não cadastrado ou incorreto", 404)
        
        const passwordIsCorrect = await bcrypt.compare(credentials.password, emailOwner.password)
        if(!passwordIsCorrect) throw new HttpError("Senha incorreta", 401)

        const secret = getVariable("JWT_SECRET")
        if(!secret) throw new Error("Sign Options incompletas")
        
        const token = jwt.sign({id: emailOwner.id}, secret, {expiresIn: "1h"})

        return {
            token,
            user: {
                id: emailOwner.id,
                name: emailOwner.name,
                email: emailOwner.email
            }
        }
    }
}