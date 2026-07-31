import { NotFoundException } from '@nestjs/common';

export const brandNotFound = new NotFoundException('brand Not Found!');