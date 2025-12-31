import {
  PipeTransform,
  Injectable,
  ArgumentMetadata,
  BadRequestException,
} from '@nestjs/common';
import { Types } from 'mongoose';
import { TaskErrorCodes, TaskErrorMessages } from 'src/tasks/tasks.enums';

@Injectable()
export class ParseObjectIdPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    if (!Types.ObjectId.isValid(value)) {
      throw new BadRequestException(
        TaskErrorMessages.INVALID_TASK_ID,
        TaskErrorCodes.INVALID_TASK_ID,
      );
    }
    return value;
  }
}
