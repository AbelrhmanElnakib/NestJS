import { applyDecorators } from '@nestjs/common';
import { IsString, IsNotEmpty, Min, Max } from 'class-validator';

export function IsName(min: number = 2, max: number = 20) {
  return applyDecorators(IsString(), IsNotEmpty(), Min(min), Max(max));
}