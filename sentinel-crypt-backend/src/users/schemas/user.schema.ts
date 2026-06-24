//Esquema para la coleccion donde se guardan los usuarios
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export enum UserRole {
  USER = 'user',
  ADMIN = 'admin',
}

@Schema({ timestamps: true })
export class User extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  surname: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ required: true, unique: true, trim: true })
  username: string;

  @Prop({ required: true })
  passwordHash: string;

  @Prop({ enum: UserRole, default: UserRole.USER })
  role: UserRole;

  @Prop({ required: true })
  encryptionSalt: string;

  @Prop({ required: true })
  verificationToken: string;

  @Prop({ required: true })
  verificationTokenIv: string;

  @Prop({ default: 'local' })
  authProvider: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
