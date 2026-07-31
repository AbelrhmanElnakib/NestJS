import { InjectModel } from '@nestjs/mongoose';
import { AbstractRepository } from '../abstract.repository';
import { Model } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { Product, TProduct } from './product.schema';

@Injectable()
export class ProductRepository extends AbstractRepository<TProduct> {
  constructor(@InjectModel(Product.name) productModel: Model<TProduct>) {
    super(productModel);
  }
}