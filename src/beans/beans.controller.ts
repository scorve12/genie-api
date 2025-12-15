import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse as SwaggerResponse,
  ApiParam,
} from '@nestjs/swagger';
import { BeansService } from './beans.service';
import { CreateBeanDto } from './dto/create-bean.dto';
import { UpdateBeanDto } from './dto/update-bean.dto';
import { BeanResponseDto } from './dto/bean-response.dto';

@ApiTags('beans')
@Controller('api/beans')
export class BeansController {
  constructor(private readonly beansService: BeansService) {}

  @Get()
  @ApiOperation({ summary: 'Get all coffee beans' })
  @SwaggerResponse({
    status: 200,
    description: 'List of all coffee beans',
    type: [BeanResponseDto],
  })
  findAll() {
    return this.beansService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a coffee bean by ID' })
  @ApiParam({ name: 'id', type: Number })
  @SwaggerResponse({
    status: 200,
    description: 'Coffee bean found',
    type: BeanResponseDto,
  })
  @SwaggerResponse({ status: 404, description: 'Bean not found' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.beansService.findOne(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new coffee bean' })
  @SwaggerResponse({
    status: 201,
    description: 'Coffee bean created',
    type: BeanResponseDto,
  })
  @SwaggerResponse({ status: 400, description: 'Invalid input' })
  create(@Body() createBeanDto: CreateBeanDto) {
    return this.beansService.create(createBeanDto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a coffee bean' })
  @ApiParam({ name: 'id', type: Number })
  @SwaggerResponse({
    status: 200,
    description: 'Coffee bean updated',
    type: BeanResponseDto,
  })
  @SwaggerResponse({ status: 404, description: 'Bean not found' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateBeanDto: UpdateBeanDto,
  ) {
    return this.beansService.update(id, updateBeanDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a coffee bean' })
  @ApiParam({ name: 'id', type: Number })
  @SwaggerResponse({ status: 200, description: 'Bean deleted successfully' })
  @SwaggerResponse({ status: 404, description: 'Bean not found' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.beansService.remove(id);
  }
}
