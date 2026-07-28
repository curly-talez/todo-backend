import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsString } from 'class-validator';

export default class CreateTodoDto {
  @ApiProperty({
    description: 'Detailed text describing task',
    example: 'Meditate for 10 minutes',
  })
  @IsString()
  @IsNotEmpty({ message: 'Task description cannot be left empty' })
  description!: string;

  @ApiProperty({
    description: 'Status of the task ',
    example: false,
  })
  @IsBoolean()
  isCompleted!: boolean;
}
