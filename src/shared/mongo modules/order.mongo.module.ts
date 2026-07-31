import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { OrderRepository } from 'src/models/order/order.repository';
import { OrderSchema, Order } from 'src/models/order/order.schema';


@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Order.name, schema: OrderSchema },
    ]),
  ],
  providers: [OrderRepository],
  exports: [OrderRepository],
})
export class OrderMongoModule {}