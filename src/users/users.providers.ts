
import { Connection } from 'mongoose';
import { DATABASE_CONNECTION } from 'src/database/database.constants';
import { userSchema } from './schemas/user.schema';
import { USER_MODEL } from './users.constants';


export const usersProviders = [
    {
        provide: USER_MODEL,
        useFactory: (connection: Connection) => connection.model('User', userSchema),
        inject: [DATABASE_CONNECTION],
    },
];
