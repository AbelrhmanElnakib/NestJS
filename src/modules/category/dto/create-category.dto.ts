import { IsName } from '../../../common/dto/validation.dto';
import { IsEmail, IsOptional, IsString } from 'class-validator';

// decorator-composition

export class CreateCategoryDto {
  @IsName()
  name: string;

  @IsString()
  @IsOptional()
  logo: string;

  @IsString()
  @IsOptional()
  folderId: string;
}