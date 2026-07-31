import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { Category } from './entities/category.entity';
import { CategoryFactoryService } from './factory/category.factory';
@Controller('category')



export class CategoryController {
  constructor(
    private readonly categoryService: CategoryService,
    private readonly categoryFactoryService: CategoryFactoryService,
  ) {}

 @Post()
 async create(@Body() createCategoryDto: CreateCategoryDto) {
   const category: Category =
     this.categoryFactoryService.createCategory(createCategoryDto);
   const createdCategory = await this.categoryService.create(category);
    return {
     message: 'category created successfully',
     success: true,
     data: createdCategory,
   };
 }
}