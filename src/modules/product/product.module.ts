import { Module } from '@nestjs/common';
import { ProductService } from './product.service';
import { ProductController } from './product.controller';
import { CommonMongoModule } from 'src/shared/mongo modules/common.mongo.module';


@Module({
  imports: [CommonMongoModule],
  controllers: [ProductController],
  providers: [ProductService],
})
export class ProductModule {}