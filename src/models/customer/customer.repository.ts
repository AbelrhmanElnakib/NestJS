import { Model } from 'mongoose';
import { ICustomer } from '../../common/interfaces/user.interface';
import { AbstractRepository } from '../abstract.repository';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Customer } from './customer.schema';
@Injectable()
export class CustomerRepository extends AbstractRepository<ICustomer> {
  constructor(@InjectModel(Customer.name) customerModel: Model<ICustomer>) {
    super(customerModel);
  }
}