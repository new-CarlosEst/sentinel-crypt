//Esquema para la coleccion donde se guardan las contraseñas
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ _id: false })
export class ExtraEncryptedData {
  @Prop({ required: true })
  data: string;

  @Prop({ required: true })
  iv: string;
}

@Schema({ timestamps: true })
export class PasswordEntry extends Document {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  username: string;

  @Prop({ required: true })
  passwordEncrypted: string;

  @Prop({ required: true })
  passwordIv: string;

  @Prop()
  description: string;

  @Prop()
  tag: string;

  //Datos extra no sensibles
  @Prop({ type: Object, default: {} })
  extraData: Record<string, any>;

  //Datos extra sensibles
  @Prop({ type: ExtraEncryptedData })
  extraEncryptedData: ExtraEncryptedData;

  //Fecha de creacion y de actualizacion
  createdAt: Date;
  updatedAt: Date;
}

export const PasswordEntrySchema = SchemaFactory.createForClass(PasswordEntry);

