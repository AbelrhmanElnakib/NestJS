import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { Brand } from './entities/brand.entity';
import { BrandRepository } from '../../models/brand/brand.repository';
import { CategoryRepository } from '../../models/category/category.repository';

@Injectable()
export class BrandService {
  constructor(
    private readonly brandRepository: BrandRepository,
    private readonly categoryRepository: CategoryRepository,
  ) {}

  async create(brand: Brand) {
    // 1. check existence
    const brandExist = await this.brandRepository.getOne({ name: brand.name });

    // 1.1 check categories
    const categories = await this.categoryRepository.getAll({
      _id: { $in: brand.categoryIds },
    });

    if (categories.length !== brand.categoryIds.length) {
      throw new NotFoundException('some categories not found');
    }

    // 2. if yes throw error
    if (brandExist) throw new ConflictException('brand already exists!');

    // 3. create new brand
    return await this.brandRepository.create(brand);
  }
}