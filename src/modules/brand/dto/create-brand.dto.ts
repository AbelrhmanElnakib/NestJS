import { IsName } from '../../../common/dto/validation.dto';
import { IsArray, IsMongoId, IsOptional, IsString } from 'class-validator';

export class CreateBrandDto {
  @IsName()
  name: string;

  @IsString()
  @IsOptional()
  logo: string;

  @IsString()
  @IsOptional()
  folderId: string;

  @IsArray()
  @IsMongoId({ each: true })
  categories: string[];
}