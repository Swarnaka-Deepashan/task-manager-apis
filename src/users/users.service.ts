import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './interfaces/user.interface';
import { Model } from 'mongoose';
import { USER_MODEL } from './users.constants';
import { TaskErrorMessages } from 'src/tasks/tasks.enums';

@Injectable()
export class UsersService {
  constructor(
      @Inject(USER_MODEL)
      private userModel: Model<User>,
    ) {}
  async create(createUserDto: CreateUserDto) {
     const user = new this.userModel(createUserDto);
    const createdUser = await user.save();
    return createdUser;
  }

  async findAll() {
    const allUsers = await this.userModel.find().exec();
    return allUsers;
  }

  // findOne(id: number) {
  //   return `This action returns a #${id} user`;
  // }

  async findOne(username: string) {
    const foundUser = await this.userModel.findOne({username});
    if (!foundUser)
      throw new NotFoundException(TaskErrorMessages.TASK_NOT_FOUND);
    return foundUser;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
