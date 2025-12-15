import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { RoastLevel } from '../../common/types/roast-level.type';

export class BeanResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: '에티오피아 예가체프' })
  name: string;

  @ApiProperty({ example: '에티오피아, 예가체프' })
  origin: string;

  @ApiProperty({ example: 'Light' })
  roastLevel: RoastLevel;

  @ApiProperty({ example: ['플로럴', '시트러스', '베르가못'] })
  flavor: string[];

  @ApiProperty({
    example: '밝은 산미와 플로럴한 향이 특징인 에티오피아 대표 원두입니다.',
  })
  description: string;

  @ApiProperty({ example: 24.99 })
  price: number;

  @ApiPropertyOptional({ example: '/uploads/beans/1234567890-abc.jpg' })
  image?: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
