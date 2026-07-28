## Steps

1. Created an app using -
   nest new todo-backend

2. Add typeorm -
   npm install --save @nestjs/typeorm typeorm

3. Add sqllite
   npm i sqlite3

4. Configure typeorm and sqlite in app Module

   TypeOrmModule.forRoot({
   type: 'sqlite',
   database: 'homeDB.db',
   autoLoadEntities: true,
   synchronize: true,
   }),

## Start coding

5. Create a resource module for todo
   - nest g resource todo
   - Configure typeorm inside todo module - imports: [TypeOrmModule.forFeature([TodoEntity])],

6. Update the TodoDto

7. Update TodoEntity

8. Update create method in todoService

- Inject todoEntitiy repository in to the service in constructor -
  @InjectRepository(TodoEntity)
  private readonly todoRepository:Repository<TodoEntity>,
- convert incoming DTO in to real Entity class instance using create()
- Save it in the SQLite database using save()
- return the row saved

8. Add error handling for the service method using try catch

- log nest js error separately
- log catch error separately
  catch (error) {
  // handling nestjs exception
  if (error instanceof HttpException) {
  throw error;
  }
  console.error('Database error during update: ', error);
  throw new InternalServerErrorException(
  'Encountered database error while updating task. Please try again!',
  );
  }

## Set up swagger

reference: https://docs.nestjs.com/openapi/introduction

1. npm install --save @nestjs/swagger

2. Import in main.ts - import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

3. Add the bellow config in main.ts
   const config = new DocumentBuilder()
   .setTitle('My TODO App')
   .setDescription('The TODO API description')
   .setVersion('1.0')
   .addTag('Todo')
   .build();
   const documentFactory = () => SwaggerModule.createDocument(app, config);

4. customise each of the apis in controller

- import in controller - import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

* Api tags
  @ApiTags('Todo Operations') // 👈 This groups everything under a beautiful heading
  @Controller('todo')
  export class TodoController {}
* Api property
  - add reallife place holder data in swagger to try out
  - This is added inside dto
  - example
    export class CreateTodoDto {
    @ApiProperty({
    description: 'The title or task description for the to-do item',
    example: 'Prepare for backend engineering interview', // 👈 This shows up in Swagger
    })
    title!: string;
    }

* Api operation
  - gives summary of the the backend api
  - @ApiOperaton({ summary: 'create new task'})
* Api response
  - gives individual summary of the api response
  - @ApiResponse({ status: 201, description: 'New task is created successfully'})

  @Post()
  @ApiOperation({ summary: 'Create a new to-do task' }) // 👈 Tiny summary description
  @ApiResponse({ status: 201, description: 'The task has been successfully created.' })
  @ApiResponse({ status: 500, description: 'Internal database error.' })
  create(@Body() createTodoDto: CreateTodoDto) {
  return this.todoService.create(createTodoDto);
  }
