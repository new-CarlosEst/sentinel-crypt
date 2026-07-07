import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [UsersModule], //Modulos externos que se importan
  controllers: [AuthController], 
  providers: [AuthService], //Aqui en providers importas los servicios o archivos que necesitas de otro modulo
})
export class AuthModule {}
