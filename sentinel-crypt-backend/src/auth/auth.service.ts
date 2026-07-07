import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { CreateUserDto } from '../users/dto/create-user.dto';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {

    constructor(private readonly usersService: UsersService) {}


    async registerUser(createUserDto: CreateUserDto) {
        const hashedPassword = await this.hashPassword(createUserDto.password);
        const { password, ...userData } = createUserDto;
        return await this.usersService.registerNewUser({
            ...userData,
            passwordHash: hashedPassword, //Esto hace que cambie el campo contraseña por la contraseña hasheada
        } as any);
    }

    async hashPassword(password: string) {
        return await bcrypt.hash(password, 10);
    }
}
