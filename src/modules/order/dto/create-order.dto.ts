import { IsEnum, IsMongoId, IsNotEmpty, IsNumber, IsPositive, IsString } from 'class-validator';
import { PaymentMethodEnum } from 'src/common/enums/payment-methos.enum';

export class CreateOrderDto {
  @IsMongoId()
  @IsNotEmpty()
  address: string;

  @IsString()
  @IsEnum(PaymentMethodEnum)
  paymentMethod: PaymentMethodEnum;

  @IsMongoId()
  @IsNotEmpty()
  product: string;

  @IsNumber()
  @IsPositive()
  @IsNotEmpty()
  quantity: number;
}