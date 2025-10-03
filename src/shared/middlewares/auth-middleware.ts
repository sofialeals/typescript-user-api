import type {Request,Response,NextFunction} from "express"
import jwt from "jsonwebtoken"

import {getVariable} from "../utils/env-util.js"
import {HttpError} from "../errors/HttpError.js"

export function authMiddleware(request: Request, response: Response, next: NextFunction) {
    const secret = getVariable("JWT_SECRET")
    try {
        const authorizationHeader = request.headers.authorization
        if (!authorizationHeader) throw new HttpError("Token de acesso não fornecido", 401)

        const token = authorizationHeader.split(" ")[1]
        if (!token) throw new HttpError("Token inválido", 401)
        
        const decoded = jwt.verify(token, secret) as { id: string }
        request.userId = decoded.id
        next()
    } catch (error){
        next(error)
    }
}