import { PartialType } from '@nestjs/swagger';
import { CreateBeanDto } from './create-bean.dto';

export class UpdateBeanDto extends PartialType(CreateBeanDto) {}
