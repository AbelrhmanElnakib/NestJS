import { Module } from '@nestjs/common';
import { BrandService } from './brand.service';
import { BrandController } from './brand.controller';
import { BrandMongoModule } from '../../shared/mongo modules/brand-mongo.module';
import { BrandFactoryService } from './factory/brand.factory';
import { CategoryMongoModule } from 'src/shared/mongo modules/category-mongo.module';

@Module({
  imports: [BrandMongoModule,CategoryMongoModule], // model + export BrandRepository
  controllers: [BrandController],
  providers: [BrandService, BrandFactoryService],
})
export class BrandModule {}