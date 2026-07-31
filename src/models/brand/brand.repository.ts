import { InjectModel } from '@nestjs/mongoose';
import { AbstractRepository } from '../abstract.repository';
import { Model } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { Brand, TBrand } from './brand.schema';

@Injectable()
export class BrandRepository extends AbstractRepository<TBrand> {
  constructor(@InjectModel(Brand.name) brandModel: Model<TBrand>) {
    super(brandModel);
  }
}