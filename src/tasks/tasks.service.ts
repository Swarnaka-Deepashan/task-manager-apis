import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TASK_MODEL } from './tasks.constants';
import { Model, Types } from 'mongoose';
import { Task } from './interfaces/task.interface';
import { TaskErrorMessages } from './tasks.enums';

@Injectable()
export class TasksService {
  constructor(
    @Inject(TASK_MODEL)
    private taskModel: Model<Task>,
  ) {}

  async create(createTaskDto: CreateTaskDto): Promise<Task> {
    const task = new this.taskModel(createTaskDto);
    const createdTask = await task.save();
    return createdTask;
  }

  async findAll(): Promise<Task[]> {
    const allTasks = await this.taskModel.find().exec();
    return allTasks;
  }

  async findOne(id: string): Promise<Task | null> {
    const foundTask = await this.taskModel.findById(id);
    if (!foundTask)
      throw new NotFoundException(TaskErrorMessages.TASK_NOT_FOUND);
    return foundTask;
  }

  async update(id: string, updateTaskDto: UpdateTaskDto): Promise<Task | null> {
    const updatedTask = await this.taskModel.findByIdAndUpdate(
      id,
      updateTaskDto,
      { new: true },
    );
    if (!updatedTask)
      throw new NotFoundException(TaskErrorMessages.TASK_NOT_FOUND);
    return updatedTask;
  }

  async remove(id: string) {
    const deletedTask = await this.taskModel.findByIdAndDelete(id);
    if (!deletedTask)
      throw new NotFoundException(TaskErrorMessages.TASK_NOT_FOUND);
    return deletedTask;
  }
}
