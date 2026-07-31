import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { BrandService } from './brand.service';
import { CreateBrandDto } from './dto/create-brand.dto';
import { BrandFactoryService } from './factory/brand.factory';
import { Brand } from './entities/brand.entity';

@Controller('brand')
export class BrandController {
  constructor(
    private readonly brandService: BrandService,
    private readonly brandFactoryService: BrandFactoryService,
  ) {}

  @Post()
  async create(@Body() createBrandDto: CreateBrandDto) {
    const brand: Brand = this.brandFactoryService.createBrand(createBrandDto);
    const createdBrand = await this.brandService.create(brand);
    return {
      message: 'brand created successfully',
      success: true,
      data: createdBrand,
    };
  }
}