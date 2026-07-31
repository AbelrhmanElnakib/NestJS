import { Injectable } from '@nestjs/common';
import { CreateBrandDto } from '../dto/create-brand.dto';
import { Brand } from '../entities/brand.entity';
import { Types } from 'mongoose';
import slugify from 'slugify';

@Injectable()
export class BrandFactoryService {
  createBrand(createBrandDto: CreateBrandDto): Brand {
    const newBrand = new Brand();
    newBrand.name = createBrandDto.name.toLowerCase();
    newBrand.slug = slugify(newBrand.name);
    newBrand.logo = createBrandDto.logo;
    newBrand.folderId = createBrandDto.folderId;
    newBrand.categoryIds = createBrandDto.categories.map(
      (id) => new Types.ObjectId(id),
    );

    return newBrand;
  }
}