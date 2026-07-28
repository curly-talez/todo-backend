import {
  HttpException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import CreateTodoDto from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { TodoEntity } from './entities/todo.entity';

@Injectable()
export class TodoService {
  constructor(
    @InjectRepository(TodoEntity)
    private readonly todoRepository: Repository<TodoEntity>,
  ) {}

  async create(createTodoDto: CreateTodoDto) {
    try {
      const newTodo = this.todoRepository.create(createTodoDto);
      const row = await this.todoRepository.save(newTodo);
      return row;
    } catch (error) {
      // database error
      console.error('Database error during creation: ', error);
      throw new InternalServerErrorException(
        'Encoutered an error while saving your task. Please try again!',
      );
    }
  }

  async findAll() {
    try {
      return await this.todoRepository.find();
    } catch (error) {
      console.error('Database error while finding your tasks: ', error);
      throw new InternalServerErrorException(
        'Encountered an error while fetching tasks. Please try again',
      );
    }
  }

  async findOne(id: number) {
    try {
      const todo = await this.todoRepository.findOne({ where: { id } });
      if (!todo)
        throw new NotFoundException(
          `Cannot find. Task with id ${id} does not exist`,
        );

      return todo;
    } catch (error) {
      // handling nestjs exception
      if (error instanceof HttpException) {
        throw error;
      }
      console.error(
        `Database error while finding task with id ${id} : ${error}`,
      );

      throw new InternalServerErrorException(
        `Encountered databbase error while fetching task with id ${id}`,
      );
    }
  }

  async update(id: number, updateTodoDto: UpdateTodoDto) {
    try {
      /**
       * Steps:
       * 1. find the item from repository
       * 2. if does not exist, throw new error
       * 3. update the row with dto data from body
       * 4. save the updated row
       * 5. return updated row
       */
      const todo = await this.todoRepository.findOne({ where: { id } });
      if (!todo) {
        throw new NotFoundException(
          `Cannot update. Task with id ${id} does not exist!`,
        );
      }

      Object.assign(todo, updateTodoDto);

      return this.todoRepository.save(todo);
    } catch (error) {
      // handling nestjs exception
      if (error instanceof HttpException) {
        throw error;
      }
      console.error('Database error during update: ', error);
      throw new InternalServerErrorException(
        'Encountered database error while updating task. Please try again!',
      );
    }
  }

  async remove(id: number) {
    /**
     * 1. find the todo item with id
     * 2. delete row from database
     * 3. send a message regarding the successful deletion
     */

    try {
      const todo = await this.todoRepository.find({ where: { id } });
      if (!todo) {
        throw new NotFoundException(
          `Cannot delete. Task with id ${id} does not exist.`,
        );
      }
      await this.todoRepository.delete(todo);

      return { message: `Task with id ${id} has been successfully deleted!` };
    } catch (error) {
      // handling nestjs exception
      if (error instanceof HttpException) {
        throw error;
      }
      console.error('Database error during deletion: ', error);
      throw new InternalServerErrorException(
        'Encountered database error during deletion of task. Please try again!',
      );
    }
  }
}
