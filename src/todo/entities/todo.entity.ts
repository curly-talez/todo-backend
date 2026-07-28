import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('todo') // Typeorn name table as todo
export class TodoEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  description!: string;

  @Column({ default: false })
  isCompleted!: boolean;
}

/**
 * Questions
 * 1. do we need todo inside Entity
 * 2. What are all these decorators
 */
