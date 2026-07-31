import { Transform } from "class-transformer";
import { arrayMinSize, IsArray, IsEnum, IsMongoId, isNotEmpty, IsNotEmpty, IsNotEmptyObject, isNumber, IsNumber, IsOptional, IsPositive, IsString, max, Max, min, Min, minLength } from "class-validator";
import { Types } from "mongoose";
import { IsName } from "src/common/dto/validation.dto";
import { DiscountEnum } from "src/common/enums/discount.enum";

export class CreateProductDto {
  @IsName()
  name: string;

  @IsName(20)
  description: string;
  

  @IsNumber()
  @IsPositive()
  @Min(1)
  price: number;


  @IsOptional()
  discount: number; // 20000

  @IsString()
  @IsEnum(DiscountEnum)
  discountType: DiscountEnum;

  @IsString()
  @IsNotEmpty()
  mainImage: string;

  @IsArray()
  @IsString({ each: true })
  subImages: string[];

  @IsNumber()
  @Transform(({ value }) => value ?? 1)
  stock: number;

  @IsMongoId()
  @Transform(({ value }) => new Types.ObjectId(value))
  categoryId: string;

  @IsMongoId()
  @Transform(({ value }) => new Types.ObjectId(value))
  brandId: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  sizes: string[];

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  colors: string[];
}

function IsValidDiscount(): (target: CreateProductDto, propertyKey: "discount") => void {
    throw new Error("Function not implemented.");
}
export default CreateProductDto;