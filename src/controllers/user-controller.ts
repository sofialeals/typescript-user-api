import type {Request,Response,NextFunction} from "express"

import type {CreateUserDTO,UpdateUserDTO} from "../schemas/user-schemas.js"
import {userIdValidationSchema,userDataValidationSchema,newDataValidationSchema,newPasswordValidationSchema} from "../schemas/user-schemas.js"
import {UserService} from "../services/user-service.js"

import {removeUndefinedFormatter} from "../shared/utils/format-util.js"

export class UserController {
    private userService = new UserService()

    createUser = async (request: Request, response: Response, next: NextFunction) => {
        try{
            const validatedData = userDataValidationSchema.parse(request.body)
            const createdUser = await this.userService.createUser((validatedData as CreateUserDTO))

            return response.status(201).json(createdUser)
        } catch(error){
            next(error)
        }
    }

    getAllUsers = async (request: Request, response: Response, next: NextFunction) => {
        try{
            const users = await this.userService.getAllUsers()
            return response.status(200).json(users)
        }catch(error){
            next(error)
        }
    }

    getUserById = async (request: Request, response: Response, next: NextFunction) => {
        try{
            const validatedId = userIdValidationSchema.parse({id: request.params.id})
            const user = await this.userService.getUserById(validatedId.id)

            return response.status(200).json(user)
        } catch(error){
            next(error)
        }
    }

    updateUser = async (request: Request, response: Response, next: NextFunction) => {
        try{
            const validatedId = userIdValidationSchema.parse({id: request.params.id})
            const validatedData = newDataValidationSchema.parse(request.body)

            const updatedUser = await this.userService.updateUser(validatedId.id, removeUndefinedFormatter(validatedData as UpdateUserDTO))

            return response.status(200).json(updatedUser)
        } catch(error){
            next(error)
        }
    }

    updatePassword = async (request: Request, response: Response, next: NextFunction) => {
        const {newPassword, currentPassword} = request.body
        try{
            const validatedId = userIdValidationSchema.parse({id: request.params.id})
            const validatedPassword = newPasswordValidationSchema.parse(newPassword, currentPassword)
            const passwordChanged = await this.userService.updatePassword(validatedId.id, validatedPassword)
            
            return response.status(200).json({message: "Senha alterada com sucesso"})
        }catch (error){
            next(error)
        }
    }

    deleteUser = async (request: Request, response: Response, next: NextFunction) => {
        try{
            const validatedId = userIdValidationSchema.parse({id: request.params.id})
            await this.userService.deleteUser(validatedId.id)
            return response.status(204).send()
        }catch(error) {
            next(error)
        }
    }
}