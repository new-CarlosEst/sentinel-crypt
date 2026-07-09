import { IsString } from "class-validator";

//Dto para iniciar sesion (el campo user puede ser email o username)
export class LoginUserDto {
    @IsString({ message: 'El usuario debe ser un texto' })
    user: string; // Puede ser email o username
    
    @IsString({ message: 'La contraseña debe ser un texto' })
    password: string;
}