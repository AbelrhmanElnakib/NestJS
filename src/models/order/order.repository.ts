import { AbstractRepository } from '../abstract.repository';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { Order, TOrder } from './order.schema';

@Injectable()
export class OrderRepository extends AbstractRepository<TOrder> {
  constructor(
    @InjectModel(Order.name) private readonly orderModel: Model<TOrder>,
  ) {
    super(orderModel);
  }
}