import {
  IsString,
  IsNotEmpty,
  MinLength,
  MaxLength,
  IsEnum,
  IsArray,
  ArrayMinSize,
  IsNumber,
  Min,
  IsOptional,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { RoastLevel } from '../../common/types/roast-level.type';

export class CreateBeanDto {
  @ApiProperty({ example: '콜롬비아 수프레모', minLength: 2 })
  @IsString()
  @MinLength(2)
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: '콜롬비아, 안티오키아' })
  @IsString()
  @IsNotEmpty()
  origin: string;

  @ApiProperty({
    enum: ['Light', 'Medium', 'Medium-Dark', 'Dark'],
    example: 'Medium',
  })
  @IsEnum(['Light', 'Medium', 'Medium-Dark', 'Dark'])
  roastLevel: RoastLevel;

  @ApiProperty({
    type: [String],
    example: ['초콜릿', '캐러멜', '너트'],
    minItems: 1,
  })
  @IsArray()
  @ArrayMinSize(1)
  @IsString({ each: true })
  flavor: string[];

  @ApiProperty({
    example: '부드러운 맛과 균형잡힌 바디감이 특징',
    minLength: 10,
    maxLength: 500,
  })
  @IsString()
  @MinLength(10)
  @MaxLength(500)
  description: string;

  @ApiProperty({ example: 22.99, minimum: 0.01 })
  @IsNumber()
  @Min(0.01)
  price: number;

  @ApiPropertyOptional({ example: '/uploads/beans/1234567890-abc.jpg' })
  @IsString()
  @IsOptional()
  image?: string;
}
