import {
  IsString,
  IsNotEmpty,
  MinLength,
  IsNumber,
  Min,
  IsBoolean,
  IsOptional,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateQuestionDto {
  @ApiProperty({ example: 'likesNutty' })
  @IsString()
  @IsNotEmpty()
  preferenceKey: string;

  @ApiProperty({ example: '고소한 맛을 좋아하시나요?', minLength: 5 })
  @IsString()
  @MinLength(5)
  questionText: string;

  @ApiProperty({
    example: '견과류나 곡물 같은 고소한 맛을 선호하시나요?',
    minLength: 5,
  })
  @IsString()
  @MinLength(5)
  description: string;

  @ApiProperty({ example: 1, minimum: 1 })
  @IsNumber()
  @Min(1)
  order: number;

  @ApiPropertyOptional({ example: true, default: true })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean = true;
}
