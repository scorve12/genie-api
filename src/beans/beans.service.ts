import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { CreateBeanDto } from './dto/create-bean.dto';
import { UpdateBeanDto } from './dto/update-bean.dto';

@Injectable()
export class BeansService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    const beans = await this.prisma.coffee.findMany({
      orderBy: { id: 'asc' },
    });

    return beans.map((bean) => ({
      ...bean,
      flavor: JSON.parse(bean.flavor),
    }));
  }

  async findOne(id: number) {
    const bean = await this.prisma.coffee.findUnique({
      where: { id },
    });

    if (!bean) {
      throw new NotFoundException('Bean not found');
    }

    return {
      ...bean,
      flavor: JSON.parse(bean.flavor),
    };
  }

  async create(createBeanDto: CreateBeanDto) {
    const bean = await this.prisma.coffee.create({
      data: {
        ...createBeanDto,
        flavor: JSON.stringify(createBeanDto.flavor),
      },
    });

    return {
      ...bean,
      flavor: JSON.parse(bean.flavor),
    };
  }

  async update(id: number, updateBeanDto: UpdateBeanDto) {
    // Check if bean exists
    await this.findOne(id);

    const updateData: any = { ...updateBeanDto };
    if (updateBeanDto.flavor) {
      updateData.flavor = JSON.stringify(updateBeanDto.flavor);
    }

    const bean = await this.prisma.coffee.update({
      where: { id },
      data: updateData,
    });

    return {
      ...bean,
      flavor: JSON.parse(bean.flavor),
    };
  }

  async remove(id: number) {
    // Check if bean exists
    await this.findOne(id);

    await this.prisma.coffee.delete({
      where: { id },
    });

    return { message: 'Bean deleted successfully' };
  }
}
