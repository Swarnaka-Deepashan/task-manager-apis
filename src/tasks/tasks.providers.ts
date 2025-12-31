
import { Connection } from 'mongoose';
import { taskSchema } from './schemas/task.schema';
import { TASK_MODEL } from './tasks.constants';
import { DATABASE_CONNECTION } from 'src/database/database.constants';

export const tasksProviders = [
    {
        provide: TASK_MODEL,
        useFactory: (connection: Connection) => connection.model('Task', taskSchema),
        inject: [DATABASE_CONNECTION],
    },
];
