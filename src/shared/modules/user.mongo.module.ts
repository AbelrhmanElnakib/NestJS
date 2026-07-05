import { Module } from '@nestjs/common';
import { UserRepository } from '../../models/user/user.repository';
import { MongooseModule, Schema } from '@nestjs/mongoose';
import { User, UserSchema } from '../../models/user/user.schema';
import {
  Customer,
  customerSchema,
} from '../../models/customer/customer.schema';
import { Admin, adminSchema } from '../../models/admin/admin.schema';
import { CustomerRepository } from '../../models/customer/customer.repository';
import { AdminRepository } from '../../models/admin/admin.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: User.name,
        schema: UserSchema,
        discriminators: [
          { name: Customer.name, schema: customerSchema },
          { name: Admin.name, schema: adminSchema },
        ],
      },
    ]),
  ],
  controllers: [],
  providers: [UserRepository, CustomerRepository, AdminRepository],
  exports: [CustomerRepository, UserRepository, AdminRepository],
})
export class UserMongoModule {}