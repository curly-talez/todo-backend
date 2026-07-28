import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import CreateTodoDto from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { TodoEntity } from './entities/todo.entity';
import { TodoService } from './todo.service';

@ApiTags('Todo operations')
@Controller('todo')
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  @Post()
  @ApiOperation({ summary: 'Create new task' })
  @ApiResponse({ status: 201, description: 'Successfully created task' })
  @ApiResponse({ status: 500, description: 'Internal database error' })
  create(@Body() createTodoDto: CreateTodoDto): Promise<TodoEntity> {
    return this.todoService.create(createTodoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Fetch all tasks' })
  @ApiResponse({ status: 201, description: 'Fetched all tasks' })
  @ApiResponse({ status: 500, description: 'Internal database error' })
  findAll(): Promise<TodoEntity[]> {
    return this.todoService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Fetch one task' })
  @ApiResponse({ status: 201, description: 'Successfully fetched task' })
  @ApiResponse({ status: 500, description: 'Internal database error' })
  findOne(@Param('id') id: string): Promise<TodoEntity> {
    return this.todoService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update task task' })
  @ApiResponse({ status: 201, description: 'Successfully updated task' })
  @ApiResponse({ status: 500, description: 'Internal database error' })
  update(
    @Param('id') id: string,
    @Body() updateTodoDto: UpdateTodoDto,
  ): Promise<TodoEntity> {
    return this.todoService.update(+id, updateTodoDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete task' })
  @ApiResponse({ status: 201, description: 'Successfully deleted task' })
  @ApiResponse({ status: 500, description: 'Internal database error' })
  remove(@Param('id') id: string): Promise<{ message: string }> {
    return this.todoService.remove(+id);
  }
}
