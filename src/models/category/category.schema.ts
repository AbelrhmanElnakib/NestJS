import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TCategory = Category & Document;

@Schema({ timestamps: true })
export class Category {
  @Prop({ type: String, required: true, trim: true })
  name: string; // " toys " >> "toys"

  @Prop({ type: String, required: true, trim: true })
  slug: string;

  @Prop({ type: String })
  logo: string;

  @Prop({ type: String })
  folderId: string; // BD random
}

export const categorySchema = SchemaFactory.createForClass(Category);