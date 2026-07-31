import { Module } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import { ProductMongoModule } from 'src/shared/mongo modules/product-mongo.module';
import { OrderMongoModule } from 'src/shared/mongo modules/order.mongo.module';

@Module({
  imports: [ProductMongoModule, OrderMongoModule],
  controllers: [OrderController],
  providers: [OrderService],
})
export class OrderModule {}