import { BadRequestException } from '@nestjs/common';

export const quantityGraterThanStock = new BadRequestException(
  'quantity is grater than the product stock',
);