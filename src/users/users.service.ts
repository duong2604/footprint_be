import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  findALl(a: any): string[] {
    console.log(a);
    return ['user1', 'user2', 'user3'];
  }
}
