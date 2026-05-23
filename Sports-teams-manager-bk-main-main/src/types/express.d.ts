import { CurrentUser } from './current-user.interface';

declare module 'express' {
  interface Request {
    user: CurrentUser;
  }
}
