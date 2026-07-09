import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { LoginUserDto } from '../users/dto/login-user.dto';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {

    constructor(private readonly usersService: UsersService) {}

    //------------------------------------------------------------------------------
    //METODOS QUE HACEN LA FUNCION DE INTERMEDIO O HERRAMIENTA
    //------------------------------------------------------------------------------


    /**
     * Metodo para hashear la contraseña
     * @param password Contraseña a hashear
     * @returns Contraseña hasheada
     */
    private async hashPassword(password: string) {
        return await bcrypt.hash(password, 10);
    }


    //------------------------------------------------------------------------------
    //METODOS QUE LLAMO DIRECTAMENTE EN LA PETICION HTTP DE CONTROLLER
    //------------------------------------------------------------------------------

    /**
     * Metodo para registrar un nuevo usuario
     * @param createUserDto Dto para verificar los datos de registro
     * @returns Usuario registrado sin la contraseña 
     */
    public async registerUser(createUserDto: CreateUserDto) {
        const hashedPassword = await this.hashPassword(createUserDto.password);
        const { password, ...userData } = createUserDto;
        return await this.usersService.createUser({
            ...userData,
            passwordHash: hashedPassword, //Esto hace que cambie el campo contraseña por la contraseña hasheada
        } as any);
    }

    public async loginUser(loginUserDto: LoginUserDto) {
        // Busco el usuario por email o username
        const user = await this.usersService.findUserByCredentials(loginUserDto);
        
        //Verifico la contraseña
        const isPasswordValid = await bcrypt.compare(loginUserDto.password, user.passwordHash);
        if (!isPasswordValid) throw new UnauthorizedException('Contraseña incorrecta');
        
        //Devuelvo el usuario sin la contraseña
        const { passwordHash, ...userWithoutPassword } = user.toObject();
        return userWithoutPassword;
    }



    

    
}
