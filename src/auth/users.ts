import { UserRole } from '../common/constants';

export interface PreDefinedUser {
  id: number;
  username: string;
  password: string;
  role: UserRole;
}

export const PREDEFINED_USERS: PreDefinedUser[] = [
  {
    id: 1,
    username: 'admin',
    password: 'admin123',
    role: UserRole.ADMIN,
  },
  {
    id: 2,
    username: 'normal',
    password: 'normal123',
    role: UserRole.NORMAL,
  },
  {
    id: 3,
    username: 'limited',
    password: 'limited123',
    role: UserRole.LIMITED,
  },
  {
    id:4,
    username:"Asadilloh",
    password:"limited2004",
    role:UserRole.ADMIN
  }
];