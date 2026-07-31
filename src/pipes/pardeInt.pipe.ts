import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  PipeTransform,
} from '@nestjs/common';

@Injectable()
export class ParseIntPipe implements PipeTransform {

  transform(value: string, metadata: ArgumentMetadata): any {

    const costValue = Number(value);

    const isNum = Number.isInteger(costValue);

    if (isNum) return value;

    throw new BadRequestException('Invalid number');
  }
}