import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  ParseIntPipe,
  ParseBoolPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse as SwaggerResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { QuestionsService } from './questions.service';
import { CreateQuestionDto } from './dto/create-question.dto';
import { UpdateQuestionDto } from './dto/update-question.dto';
import { QuestionResponseDto } from './dto/question-response.dto';

@ApiTags('questions')
@Controller('api/questions')
export class QuestionsController {
  constructor(private readonly questionsService: QuestionsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all questions' })
  @ApiQuery({
    name: 'active',
    required: false,
    type: Boolean,
    description: 'Filter by active status',
  })
  @SwaggerResponse({
    status: 200,
    description: 'List of questions',
    type: [QuestionResponseDto],
  })
  findAll(
    @Query('active', new ParseBoolPipe({ optional: true })) active?: boolean,
  ) {
    return this.questionsService.findAll(active);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a question by ID' })
  @ApiParam({ name: 'id', type: Number })
  @SwaggerResponse({
    status: 200,
    description: 'Question found',
    type: QuestionResponseDto,
  })
  @SwaggerResponse({ status: 404, description: 'Question not found' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.questionsService.findOne(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new question' })
  @SwaggerResponse({
    status: 201,
    description: 'Question created',
    type: QuestionResponseDto,
  })
  @SwaggerResponse({ status: 400, description: 'Invalid input' })
  create(@Body() createQuestionDto: CreateQuestionDto) {
    return this.questionsService.create(createQuestionDto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a question' })
  @ApiParam({ name: 'id', type: Number })
  @SwaggerResponse({
    status: 200,
    description: 'Question updated',
    type: QuestionResponseDto,
  })
  @SwaggerResponse({ status: 404, description: 'Question not found' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateQuestionDto: UpdateQuestionDto,
  ) {
    return this.questionsService.update(id, updateQuestionDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a question' })
  @ApiParam({ name: 'id', type: Number })
  @SwaggerResponse({
    status: 200,
    description: 'Question deleted successfully',
  })
  @SwaggerResponse({ status: 404, description: 'Question not found' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.questionsService.remove(id);
  }
}
