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
  titulo: string;

  @Prop({ required: true })
  usuario: string;

  @Prop({ required: true })
  passwordEncrypted: string;

  @Prop({ required: true })
  iv: string;

  @Prop()
  descripcion: string;

  @Prop()
  etiqueta: string;

  @Prop({ type: Object, default: {} })
  extraData: Record<string, any>;

  @Prop({ type: ExtraEncryptedData })
  extraEncryptedData: ExtraEncryptedData;
}

export const PasswordEntrySchema = SchemaFactory.createForClass(PasswordEntry);
