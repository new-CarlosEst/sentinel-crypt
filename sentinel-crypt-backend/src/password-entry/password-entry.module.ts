//Modulo de nestjs para la gestion de la coleccion de contraseñas
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PasswordEntry, PasswordEntrySchema } from './schemas/password-entry.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: PasswordEntry.name, schema: PasswordEntrySchema }]),
  ],
})
export class PasswordEntryModule {}
