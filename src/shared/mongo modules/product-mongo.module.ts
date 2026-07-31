import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductRepository } from 'src/models/product/product.repository';
import { Product, productSchema } from 'src/models/product/product.schema';


@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Product.name, schema: productSchema },
    ]),
  ],
  providers: [ProductRepository],
  exports: [ProductRepository, MongooseModule],
})
export class ProductMongoModule {}