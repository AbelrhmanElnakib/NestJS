import { Injectable } from '@nestjs/common';
import { CategoryRepository } from '../../models/category/category.repository';
import { Category } from './entities/category.entity';

@Injectable()
export class CategoryService {
  constructor(
    private readonly categoryRepository: CategoryRepository,
  ) {}

  async create(category: Category) {
    return await this.categoryRepository.create(category);
  }
}