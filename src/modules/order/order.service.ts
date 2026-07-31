import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Types } from 'mongoose';
import { CreateOrderDto } from './dto/create-order.dto';
import { ProductRepository } from '../../models/product/product.repository';
import { OrderStatusEnum } from '../../common/enums/order-status.enum';
import { OrderRepository } from 'src/models/order/order.repository';
import { productNotFound } from '../product/product error';
import { PaymentMethodEnum } from 'src/common/enums/payment-methos.enum';
import { quantityGraterThanStock } from './order error';
import { string } from 'zod';

@Injectable()
export class OrderService {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly orderRepository: OrderRepository,
    private readonly configService: ConfigService,
  ) {}

  async create(createOrderDto: CreateOrderDto) {
    // 1. check product exist [case cart >> check products existence]
    const productExist = await this.productRepository.getOne({
      _id: createOrderDto.product,
    });

    if (!productExist) {
      throw productNotFound;
    }

    // 2. check product stock
    if (createOrderDto.quantity > productExist.stock) {
      throw quantityGraterThanStock;
    }

    // 3. prepared obj
    const preparedObj = {
      orderId: String(Math.floor(Math.random() * 10000 + 99999)),
      addressId: new Types.ObjectId(createOrderDto.address),
      orderItems: [
        {
          pId: productExist._id,
          pName: productExist.name,
          quantity: createOrderDto.quantity,
          pDiscount: productExist.discount,
          pFinalPrice: productExist.finalprice,
          pPrice: productExist.price,
          subTotal: createOrderDto.quantity * productExist.finalprice,
        },
      ],
      paymentMethod: createOrderDto.paymentMethod,
      status:
        createOrderDto.paymentMethod == PaymentMethodEnum.COD
          ? OrderStatusEnum.placed
          : OrderStatusEnum.pending,
      subTotal: productExist.finalprice * createOrderDto.quantity,
      fees:
        createOrderDto.paymentMethod == PaymentMethodEnum.COD
          ? (this.configService.get('COD_FEES') as number)
          : 0,
      total:
        productExist.finalprice * createOrderDto.quantity +
        (createOrderDto.paymentMethod == PaymentMethodEnum.COD
          ? (this.configService.get('COD_FEES') as number)
          : 0),
    };

    if (
      createOrderDto.paymentMethod == PaymentMethodEnum.COD &&
      preparedObj.total > 200000
    ) {
      throw new BadRequestException('cannot proceed this order with COD.');
    }
    // 4. if paymentMethod == COD
    const createdOrder = await this.orderRepository.create(preparedObj);

    if (createOrderDto.paymentMethod == PaymentMethodEnum.COD) {
      return createdOrder;
    }

    // 5. create order into DB >> orderStatus == 'placed'
    // 6. if visa >> payment gateway integration
    const body = {
      merchantId: 'MID-47688-581',
      paymentType: 'credit',
      amount: preparedObj.total,
      currency: 'egp',
      order: createdOrder._id,
      type: 'one-time',
      allowedMethods: 'card,wallet',
      enable3DS: true,
      serverWebhook: 'http://localhost:3000/order/webhook', // todo
      merchantRedirect: 'https://youtube.com',
      failureRedirect: false,
      description: 'pay for e-commerce app - c45-g3',
      interactionSource: 'ECOMMERCE',
      expireAt: new Date(Date.now() + 2000).toISOString(),
      customer: { reference: 'ka3bora@gmail.com' },
    };

    const res = await fetch('https://test-api.kashier.io/v3/payment/sessions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': this.configService.get('kashier').apiKey,
        Authorization: this.configService.get('kashier').apiSecret,
      },
      body: JSON.stringify(body),
    });

    return { createdOrder, kashierRes: await res.json() };
  }
}