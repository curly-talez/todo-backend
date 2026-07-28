import { ApiProperty } from '@nestjs/swagger';

export default class CreateTodoDto {
  @ApiProperty({
    description: 'Detailed text describing task',
    example: 'Meditate for 10 minutes',
  })
  description!: string;

  @ApiProperty({
    description: 'Status of the task ',
    example: false,
  })
  isCompleted!: boolean;
}
