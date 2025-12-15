import { ApiProperty } from '@nestjs/swagger';

export class QuestionResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'likesAcidity' })
  preferenceKey: string;

  @ApiProperty({ example: '산미가 있는 원두를 선호하시나요?' })
  questionText: string;

  @ApiProperty({
    example: '밝고 상큼한 시트러스나 과일 같은 산미를 좋아하시나요?',
  })
  description: string;

  @ApiProperty({ example: 1 })
  order: number;

  @ApiProperty({ example: true })
  isActive: boolean;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
