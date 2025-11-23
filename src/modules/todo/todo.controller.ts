import { Body, Controller, Delete, Get, Param, Post, Put, Query } from "@nestjs/common";

import { PaginationDto } from "@/shared/dto/pagination.dto";
import { TodoService } from "./todo.service";
import { CreateTodoDto } from "./dto/create-todo.dto";

@Controller('todos')
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  @Post()
  create(@Body() createTodoDto: CreateTodoDto) {
    return this.todoService.createTodo(createTodoDto);
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.todoService.findAll(paginationDto);
  }

  @Get(':id')
  findOne(@Param() params: any) {
    return this.todoService.findOne(params.id);
  }

  @Put(':id')
  update(@Param() params: any, @Body() updateTodoDto: CreateTodoDto) {
    return this.todoService.updateTodo(updateTodoDto, params.id)
  }

  @Delete(':id')
  deleteOne(@Param() params: any) {
    return this.todoService.deleteOne(params.id)
  }
}
