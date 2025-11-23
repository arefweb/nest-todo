import { HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

import { PaginationDto } from "@/shared/dto/pagination.dto";
import { Todo } from "./entities/todo.entity";
import { CreateTodoDto } from "./dto/create-todo.dto";


@Injectable()
export class TodoService {
  constructor(
    @InjectRepository(Todo)
    private readonly todoRepo: Repository<Todo>,
  ) {}

  createTodo(createTodoDto: CreateTodoDto) {
    const todo = this.todoRepo.create(createTodoDto);
    return this.todoRepo.save(todo);
  }

  async updateTodo(updateTodoDto: CreateTodoDto, id: number) {
    await this.todoRepo.update({ id }, updateTodoDto);
    return {
      status: HttpStatus.NO_CONTENT,
      message: 'Todo updated successfully',
    };
  }

  async findAll({ page = 1, size = 10 }: PaginationDto) {
    const skip = (page - 1) * size;

    const [data, total] = await this.todoRepo.findAndCount({
      skip,
      take: size,
    });

    return {
      data,
      total,
      page,
      size,
      last_page: Math.ceil(total / size),
    };
  }

  findOne(id: number): Promise<Todo | null> {
    return this.todoRepo.findOneBy({ id });
  }

  async deleteOne(id: number) {
    await this.todoRepo.delete({ id });
    return { status: HttpStatus.NO_CONTENT }
  }
}