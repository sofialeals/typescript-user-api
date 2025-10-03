import bcrypt from "bcryptjs"

import {AppDataSource} from "../shared/config/data-source.js"
import {User} from "../shared/models/User.js"
import {HttpError} from "../shared/errors/HttpError.js"
import type {UpdateUserDTO,CreateUserDTO,ChangePasswordDTO} from "../schemas/user-schemas.js"

export class UserService {
    private userRepository = AppDataSource.getRepository(User)

    private async findByEmail(userEmail: string): Promise<boolean>{
        const emailExists = await this.userRepository.findOne({where: {email: userEmail}})
        return emailExists ? true : false
    }

    async createUser(userData: CreateUserDTO): Promise<Omit<User, "password">> {
        const emailRegistered = await this.findByEmail(userData.email)
        if(emailRegistered) throw new HttpError("Email já cadastrado", 409)

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(userData.password, salt);

        const user = this.userRepository.create({
            name: userData.name,
            email: userData.email,
            password: hashedPassword
        })

        await this.userRepository.save(user)

        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }

    async getAllUsers(): Promise<User[]> {
        return await this.userRepository.find()
    }

    async getUserById(id: number): Promise<User> {
        const user = await this.userRepository.findOneBy({ id })
        if(!user) throw new HttpError("Usuário não encontrado", 404)
        return user
    }

    async updateUser(id: number, newData: UpdateUserDTO): Promise<User> {
        if(Object.keys(newData).length === 0) throw new HttpError("Nenhum dado enviado para atualização", 400)
        
        if(newData.email){
            const emailRegistered = await this.findByEmail(newData.email)
            if(emailRegistered) throw new HttpError("Email já cadastrado", 409)
        }

        const user = await this.getUserById(id)
        if(!user) throw new HttpError("Usuário não encontrado", 404)

        Object.assign(user, newData)
        return await this.userRepository.save(user)
    }

    async updatePassword(id: number, data: ChangePasswordDTO){
        const user = await this.getUserById(id)
        if(!user) throw new HttpError("Usuário não encontrado", 404)
        
        const passwordIsCorrect = await bcrypt.compare(data.currentPassword, user.password)
        if(!passwordIsCorrect) throw new HttpError("Senha incorreta", 401)

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(data.password, salt);

        await this.userRepository.save(user);
    }

    async deleteUser(id: number){
        const user = await this.getUserById(id)
        if(!user) throw new HttpError("Usuário não encontrado", 404)
            
        await this.userRepository.delete(id)
    }
}