import type {Request,Response,NextFunction,ErrorRequestHandler} from "express"
import {ZodError} from "zod"

import {zodErrorFormatter} from "../utils/format-util.js"
import {HttpError} from "../errors/HttpError.js"

export const errorHandler: ErrorRequestHandler = (error: any, request: Request, response: Response, next: NextFunction) => {
    console.error("Erro capturado:", error)
    if(error instanceof ZodError){
        return response.status(400).json({
            message: "Erro de validação de dados",
            error: zodErrorFormatter(error)
        })
    }

    if(error instanceof HttpError){
        return response.status(error.httpErrorStatusCode).json({
            message: error.message
        })
    }

    return response.status(500).json({message: "Erro interno do servidor"})
}