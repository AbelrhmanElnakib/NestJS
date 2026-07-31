import { NotFoundException } from '@nestjs/common';

export const productNotFound = new NotFoundException('Product not found');