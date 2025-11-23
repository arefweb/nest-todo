import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity()
export class Todo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  description: string;

  @Column({ default: false })
  completed: boolean;

  // why did we use @CreateDateColumn and not @Coulmn?
  // because CreateDateColumn creates a default value(date) if no value is provided
  // whereas if we defined it with @Coulmn, it wouldn't fill the right type of value.
  @CreateDateColumn()
  createdAt: Date;
}
