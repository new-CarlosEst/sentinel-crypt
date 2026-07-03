import { IsEmail, IsString, MinLength } from "class-validator";

//Dto para crear un usuario
export class CreateUserDto {
    @IsString({ message: 'El nombre debe ser un texto' })
    name: string;
    
    @IsString({ message: 'El apellido debe ser un texto' })
    surname: string;
    
    @IsEmail({}, { message: 'El email proporcionado no es válido' })
    email: string;
    
    @IsString({ message: 'El nombre de usuario debe ser un texto' })
    username: string;
    
    @IsString({ message: 'La contraseña debe ser un texto' })
    @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres' })
    password: string;
}